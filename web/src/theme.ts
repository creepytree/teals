/* Theming — two color axes and a theme, one palette (assets/palette.json):

     accent — the vivid hue of accent elements (hex; drives --accent*)
     flavor — the hue of the *neutral* surfaces (--flavor-hue / --flavor-on),
              a calm tint applied to background, border and text
     theme  — which end of the surface ladder is up: "dark", "light", or
              "auto" (follow the OS). Resolved here, never in CSS: the
              *resolved* value is written to <html data-theme> so teals.css
              defines the ladder once and light mode only restates its scalars.

   Holds the palette definition, CSS-variable application and favicon sync.
   Imported for its side effect — applying the stored accent and
   flavor as soon as the bundle loads — and used by <teals-accent-picker> and
   <teals-flavor-picker> for the UI.

   The localStorage keys are namespaced per app via <body data-teals-slug="...">
   so every app remembers its own accent and flavor. */

import palette from "../../assets/palette.json";

export interface AccentSwatch {
    name: string;
    hex: string;
    hue: number;
}

/* the accent palette lives in assets/palette.json (single source of truth),
   ordered as a hue walk */
export const ACCENT_SWATCHES: AccentSwatch[] = palette.accents;
export const ACCENTS: string[] = ACCENT_SWATCHES.map((swatch) => swatch.hex);
export const DEFAULT_ACCENT =
    ACCENT_SWATCHES.find((swatch) => swatch.name === palette.default)?.hex ?? ACCENTS[0];

export interface FlavorSwatch {
    name: string;
    hue: number;
    /* the palette hex this hue came from — the surfaces never paint it (they
       supply their own lightness/chroma), but the picker does, so the two
       swatch rows read as one palette in one order */
    hex: string;
}

/* the flavor axis is the accent palette seen from the other side: same names,
   same order, same colors in the picker — only the oklch hue is carried
   through to the surfaces */
export const FLAVOR_SWATCHES: FlavorSwatch[] = ACCENT_SWATCHES.map((swatch) => ({
    name: swatch.name,
    hue: swatch.hue,
    hex: swatch.hex,
}));
export const FLAVORS: string[] = FLAVOR_SWATCHES.map((swatch) => swatch.name);
/* the flavor an app opens with — the palette's default swatch, the same one the
   accent defaults to. teals.css carries its hue as --tl-flavor-default-hue so the
   first paint is already right; gen-contracts.mjs fails the build if they drift. */
export const DEFAULT_FLAVOR: string = palette.default;
/* kept for apps that call applyFlavor("neutral"): it means "back to the default" */
export const NEUTRAL_FLAVOR = "neutral";

/* localStorage key for one stored UI preference of this app (theme axes, the sidenav rail) */
export function storageKey(axis: string): string {
    return `${document.body?.dataset.tealsSlug || "teals"}-${axis}`;
}

function hexToRgb(color: string): [number, number, number] {
    return [parseInt(color.slice(1, 3), 16), parseInt(color.slice(3, 5), 16), parseInt(color.slice(5, 7), 16)];
}

function toHex(r: number, g: number, b: number): string {
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/* WCAG relative luminance */
function luminance(r: number, g: number, b: number): number {
    const channel = (value: number): number => {
        const v = value / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/* The palette is tuned to sit on a dark field; the same hex on a white one is
   too light to read as text or to hold white label text as a fill. Walk the
   color toward black — a straight line that keeps the hue — until it clears
   4.5:1 against white. Dark mode never calls this. */
/* Text needs 4.5:1 against white; a graphic (the app's logo, an icon) needs
   only 3:1 (WCAG 1.4.11), so it keeps far more of the palette's brightness. */
const TEXT_CONTRAST = 4.5;
const MARK_CONTRAST = 3;

function darkenForLight(r: number, g: number, b: number, contrast = TEXT_CONTRAST): [number, number, number] {
    const maxLuminance = 1.05 / contrast - 0.05;
    if (luminance(r, g, b) <= maxLuminance) return [r, g, b];
    let low = 0;
    let high = 1;
    for (let i = 0; i < 18; i++) {
        const mid = (low + high) / 2;
        if (luminance(r * mid, g * mid, b * mid) > maxLuminance) high = mid;
        else low = mid;
    }
    return [Math.round(r * low), Math.round(g * low), Math.round(b * low)];
}

function setAccentVars(r: number, g: number, b: number): string {
    const root = document.documentElement;
    const light = resolved === "light";
    /* --accent: text and fills under white labels (4.5:1 on a light page).
       --accent-mark: the logo and other graphics — the palette hex on a
       dark page, darkened only to 3:1 on a light one, so it keeps its glow.
       --accent-soft: the wash. On a dark field the palette hex at 18%; on a
       white one that is near-invisible for the light swatches (yellow, lime),
       so it is the mark color at 16%, which gives every swatch the same tint. */
    const [ar, ag, ab] = light ? darkenForLight(r, g, b) : [r, g, b];
    const [mr, mg, mb] = light ? darkenForLight(r, g, b, MARK_CONTRAST) : [r, g, b];
    root.style.setProperty("--accent", toHex(ar, ag, ab));
    root.style.setProperty("--accent-rgb", `${ar}, ${ag}, ${ab}`);
    root.style.setProperty("--accent-mark", toHex(mr, mg, mb));
    root.style.setProperty("--accent-soft", light ? `rgba(${mr}, ${mg}, ${mb}, 0.16)` : `rgba(${r}, ${g}, ${b}, 0.18)`);
    return toHex(r, g, b);
}

/* The app's logo — what the navbar / login card hold in their `logo` slot.
   The framework ships no mark of its own; it only reuses the app's: an inline
   <svg> tints an opted-in favicon and masks the .tl-empty watermark, an <img>
   masks the watermark only (an image cannot be recolored). */
let mark: Element | null = null;

export function setBrandMark(el: Element | null): void {
    if (el === mark) return;
    mark = el;
    publishMark();
    if (current) updateFavicon(current);
}

/* the logo as a standalone svg document; `color` feeds its currentColor fills */
function markDocument(color: string): string {
    if (!(mark instanceof SVGSVGElement)) return "";
    const copy = mark.cloneNode(true) as SVGSVGElement;
    for (const name of ["slot", "class", "style", "width", "height"]) copy.removeAttribute(name);
    copy.setAttribute("color", color);
    return new XMLSerializer().serializeToString(copy);
}

/* <link rel="icon" data-tl-tint> follows the accent, drawn from an inline svg logo */
function updateFavicon(color: string): void {
    const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon'][data-tl-tint]");
    const doc = markDocument(color);
    if (!favicon || !doc) return;
    favicon.href = "data:image/svg+xml," + encodeURIComponent(doc);
}

export function applyAccent(color: string): void {
    current = color;
    const [r, g, b] = hexToRgb(color);
    setAccentVars(r, g, b);
    /* the favicon sits on browser chrome, not on the page — it keeps the
       palette color whichever way the theme goes */
    updateFavicon(color);
}

export function saveAccent(value: string): void {
    localStorage.setItem(storageKey("accent"), value);
}

function applyStored(): void {
    const stored = localStorage.getItem(storageKey("accent"));
    /* anything that is not a hex (an old "rainbow" pick included) falls back to the default */
    applyAccent(/^#[0-9a-f]{6}$/i.test(stored || "") ? (stored as string) : DEFAULT_ACCENT);
}

/* Publish the logo as a CSS mask url for light-DOM styles: .tl-empty paints it
   as an accent-tinted watermark. No logo, no watermark. */
function publishMark(): void {
    const root = document.documentElement.style;
    const doc = markDocument("#000");
    const url = doc
        ? `url("data:image/svg+xml,${encodeURIComponent(doc)}")`
        : mark instanceof HTMLImageElement && mark.src
          ? `url("${mark.src}")`
          : "";
    if (url) root.setProperty("--tl-empty-mark", url);
    else root.removeProperty("--tl-empty-mark");
}

/* ---------- theme ---------- */

export type ThemeName = "auto" | "light" | "dark";
export const THEMES: ThemeName[] = ["auto", "light", "dark"];
export const DEFAULT_THEME: ThemeName = "auto";

/* what the user asked for, and what that currently resolves to. CSS only ever
   sees `resolved`; `preference` is what the toggle cycles and what is stored. */
let preference: ThemeName = DEFAULT_THEME;
let resolved: "light" | "dark" = "dark";
/* the accent hex as given, before any light-mode darkening */
let current = DEFAULT_ACCENT;
let themeMedia: MediaQueryList | null = null;

function systemTheme(): "light" | "dark" {
    return themeMedia?.matches ? "light" : "dark";
}

/* re-resolve on an OS change, but only while the app is actually on "auto" */
function onSystemThemeChange(): void {
    if (preference === "auto") applyTheme("auto");
}

/* The theme the page is painted in right now ("auto" already resolved). */
export function resolvedTheme(): "light" | "dark" {
    return resolved;
}

/* The theme the user picked — "auto" stays "auto" here. */
export function currentTheme(): ThemeName {
    return preference;
}

/* Paint the page dark, light, or whichever the OS asks for. Writes the
   *resolved* theme to <html data-theme>, and re-applies the accent, which is
   tuned per theme (see darkenForLight). */
export function applyTheme(name: ThemeName): void {
    preference = THEMES.includes(name) ? name : DEFAULT_THEME;
    if (preference === "auto" && !themeMedia) {
        themeMedia = window.matchMedia("(prefers-color-scheme: light)");
        themeMedia.addEventListener("change", onSystemThemeChange);
    }
    resolved = preference === "auto" ? systemTheme() : preference;
    document.documentElement.dataset.theme = resolved;
    /* the accent is a different hex on a light field */
    const [r, g, b] = hexToRgb(current);
    setAccentVars(r, g, b);
}

export function saveTheme(value: string): void {
    localStorage.setItem(storageKey("theme"), value);
}

/* the stored preference, or the default when nothing was ever picked */
export function storedTheme(): ThemeName {
    const stored = localStorage.getItem(storageKey("theme")) as ThemeName | null;
    return stored && THEMES.includes(stored) ? stored : DEFAULT_THEME;
}

/* ---------- flavor ---------- */

/* Tint the neutral surfaces with a palette hue. `name` is a swatch name;
   NEUTRAL_FLAVOR means the default tint (--tl-flavor-default-hue). Anything else
   is ignored. */
export function applyFlavor(name: string): void {
    const root = document.documentElement;
    if (name === NEUTRAL_FLAVOR) {
        clearFlavor();
        return;
    }
    const swatch = FLAVOR_SWATCHES.find((entry) => entry.name === name);
    if (!swatch) return;
    root.style.setProperty("--flavor-hue", String(swatch.hue));
    root.style.setProperty("--flavor-on", "1");
}

/* back to the default tint: drop the overrides so teals.css owns the value */
export function clearFlavor(): void {
    const root = document.documentElement;
    root.style.removeProperty("--flavor-hue");
    root.style.removeProperty("--flavor-on");
}

export function saveFlavor(value: string): void {
    localStorage.setItem(storageKey("flavor"), value);
}

export function clearSavedFlavor(): void {
    localStorage.removeItem(storageKey("flavor"));
}

/* the stored flavor name, or null when the app is on the default tint (an old
   "rainbow" pick included) */
export function storedFlavor(): string | null {
    const stored = localStorage.getItem(storageKey("flavor"));
    if (stored === NEUTRAL_FLAVOR) return stored;
    return FLAVORS.includes(stored || "") ? (stored as string) : null;
}

function applyStoredFlavor(): void {
    const stored = storedFlavor();
    if (stored) applyFlavor(stored);
}

/* module side effect: restore the theme, accent and flavor as soon as the
   bundle loads. Theme goes first — it decides which field the accent is
   adjusted for, and applyStored() paints the accent right after. */
function restore(): void {
    applyTheme(storedTheme());
    applyStored();
    applyStoredFlavor();
}

if (document.body) {
    restore();
} else {
    document.addEventListener("DOMContentLoaded", restore);
}
