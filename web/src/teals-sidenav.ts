/* <teals-sidenav> — the app drawer: side navigation for an app that outgrows a
   tab strip. A direct child of <body>; teals.css then lays the page out as a
   grid (navbar across the top, the drawer down the left, main beside it).

   <teals-sidenav>
       <div class="tl-nav-group">Resources</div>
       <a class="tl-nav-item" href="/stacks"><teals-icon name="layers"></teals-icon><span>Stacks</span><span class="tl-badge">12</span></a>
       <details class="tl-nav-sub">
           <summary class="tl-nav-item"><teals-icon name="box"></teals-icon><span>Images</span></summary>
           <a class="tl-nav-item" href="/images/unused"><span>Unused</span></a>
       </details>
   </teals-sidenav>

   Entries are the app's own light DOM, styled by teals.css. Two modes, per entry:
   - links: `a.tl-nav-item[href]` — each section is its own page. Mark the current one
     with aria-current="page"; with none marked, the entry whose path is the longest
     prefix of location.pathname is marked.
   - panels: `button.tl-nav-item[data-panel="x"]` — switches the page's
     .tl-tab-panel[data-tab-panel="x"] sections like <teals-tabs> and emits "tab-change".

   Desktop: the footer button collapses it to an icon rail, remembered per app slug.
   Below 900px it is an off-canvas drawer, opened from the menu button <teals-navbar>
   shows when a sidenav exists; Escape, the scrim and picking an entry close it. */

import { css, html, LitElement, svg } from "./lit-vendor.js";
import { customElement, property } from "./lit-vendor.js";
import { hostHidden } from "./host-hidden.js";
import { storageKey } from "./theme.js";

const NARROW = "(max-width: 900px)";

@customElement("teals-sidenav")
export class TealsSidenav extends LitElement {
    /** The active panel, for entries that switch panels (`data-panel`). */
    @property() active = "";
    /** Desktop icon rail. Restored from storage per app slug. */
    @property({ type: Boolean, reflect: true }) collapsed = false;
    /** Narrow viewports: the off-canvas drawer is open. */
    @property({ type: Boolean, reflect: true }) open = false;
    /** Accessible name of the navigation landmark. */
    @property() label = "Main";

    private titled = new WeakSet<Element>();

    static styles = [
        css`
            :host {
                display: block;
                box-sizing: border-box;
                width: var(--tl-sidenav-width, 232px);
                transition: width var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            :host([collapsed]) {
                width: var(--tl-sidenav-rail, 58px);
            }

            .panel {
                display: flex;
                flex-direction: column;
                box-sizing: border-box;
                height: 100%;
                border-right: 1px solid var(--border);
                background: var(--tl-sidenav-bg, var(--bg));
            }

            nav {
                display: flex;
                flex: 1;
                flex-direction: column;
                gap: 1px;
                min-height: 0;
                padding: 12px 10px;
                overflow-x: hidden;
                overflow-y: auto;
                scrollbar-width: thin;
            }

            :host([collapsed]) nav {
                padding-inline: 8px;
            }

            .foot {
                display: flex;
                justify-content: flex-end;
                padding: 6px 10px;
                border-top: 1px solid var(--border-muted);
            }

            :host([collapsed]) .foot {
                justify-content: center;
            }

            .collapse {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 30px;
                height: 30px;
                padding: 0;
                border: 0;
                border-radius: var(--radius-sm);
                background: none;
                color: var(--text-muted);
                cursor: pointer;
            }

            .collapse:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            .collapse:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            .collapse svg {
                width: 16px;
                height: 16px;
                transition: transform var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            :host([collapsed]) .collapse svg {
                transform: rotate(180deg);
            }

            .scrim {
                display: none;
            }

            /* off-canvas: the host covers the viewport without catching the
               pointer until open; the panel slides in over a scrim */
            @media (max-width: 900px) {
                :host,
                :host([collapsed]) {
                    position: fixed;
                    inset: 0;
                    z-index: 70;
                    width: auto;
                    pointer-events: none;
                }

                .scrim {
                    display: block;
                    position: absolute;
                    inset: 0;
                    background: var(--tl-scrim);
                    opacity: 0;
                    transition: opacity var(--tl-dur, 0.2s) var(--tl-ease, ease);
                }

                .panel {
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    width: min(280px, 85vw);
                    box-shadow: var(--shadow);
                    transform: translateX(-100%);
                    visibility: hidden;
                    transition:
                        transform var(--tl-dur, 0.2s) var(--tl-ease, ease),
                        visibility 0s linear var(--tl-dur, 0.2s);
                }

                :host([open]) {
                    pointer-events: auto;
                }

                :host([open]) .scrim {
                    opacity: 1;
                }

                :host([open]) .panel {
                    transform: none;
                    visibility: visible;
                    transition: transform var(--tl-dur, 0.2s) var(--tl-ease, ease);
                }

                :host([collapsed]) nav {
                    padding-inline: 10px;
                }

                .foot {
                    display: none;
                }
            }
        `,
        hostHidden,
    ];

    connectedCallback(): void {
        super.connectedCallback();
        this.collapsed = localStorage.getItem(storageKey("sidenav")) === "rail";
        this.addEventListener("click", this.onClick);
        document.addEventListener("keydown", this.onKeydown);
        /* the navbar shows its menu button once it knows a drawer exists */
        window.dispatchEvent(new CustomEvent("teals-sidenav-change"));
    }

    disconnectedCallback(): void {
        super.disconnectedCallback();
        this.removeEventListener("click", this.onClick);
        document.removeEventListener("keydown", this.onKeydown);
        window.dispatchEvent(new CustomEvent("teals-sidenav-change"));
    }

    firstUpdated(): void {
        const panels = this.panelItems();
        if (panels.length && !this.active) this.active = panels[0].dataset.panel ?? "";
        /* links mark the current page from the path; a panel-switching drawer marks its active panel instead */
        if (!panels.length && !this.querySelector(".tl-nav-item[aria-current]")) this.markCurrentLink();
        /* a sub-group holding the current entry starts open */
        for (const sub of this.querySelectorAll<HTMLDetailsElement>("details.tl-nav-sub")) {
            if (sub.querySelector(":scope > :not(summary)[aria-current]")) sub.open = true;
        }
    }

    updated(): void {
        this.syncPanels();
        this.syncTitles();
    }

    /** Open, close or toggle the off-canvas drawer (narrow viewports). */
    toggleDrawer(force?: boolean): void {
        const open = force ?? !this.open;
        if (open === this.open) return;
        this.open = open;
        this.dispatchEvent(new CustomEvent("drawer-toggle", { detail: { open }, bubbles: true }));
        if (open) {
            this.updateComplete.then(() => {
                const target =
                    this.querySelector<HTMLElement>(".tl-nav-item[aria-current]") ??
                    this.querySelector<HTMLElement>(".tl-nav-item");
                target?.focus();
            });
        }
    }

    /** Collapse to (or expand from) the desktop icon rail; remembered per app slug. */
    toggleCollapsed(force?: boolean): void {
        this.collapsed = force ?? !this.collapsed;
        localStorage.setItem(storageKey("sidenav"), this.collapsed ? "rail" : "full");
    }

    private panelItems(): HTMLElement[] {
        return [...this.querySelectorAll<HTMLElement>(".tl-nav-item[data-panel]")];
    }

    private markCurrentLink(): void {
        const here = location.pathname.replace(/\/+$/, "") || "/";
        let best: HTMLAnchorElement | undefined;
        let bestLen = -1;
        for (const a of this.querySelectorAll<HTMLAnchorElement>("a.tl-nav-item[href]")) {
            const path = new URL(a.href, location.href).pathname.replace(/\/+$/, "") || "/";
            const hit = path === here || (path !== "/" && here.startsWith(path + "/")) || (path === "/" && here === "/");
            if (hit && path.length > bestLen) {
                best = a;
                bestLen = path.length;
            }
        }
        best?.setAttribute("aria-current", "page");
    }

    private syncPanels(): void {
        const items = this.panelItems();
        if (!items.length) return;
        for (const item of items) {
            if (item.dataset.panel === this.active) item.setAttribute("aria-current", "page");
            else item.removeAttribute("aria-current");
        }
        for (const panel of document.querySelectorAll<HTMLElement>("[data-tab-panel]")) {
            panel.classList.toggle("active", panel.dataset.tabPanel === this.active);
        }
    }

    /* the rail shows icons only, so each entry gets its label as a tooltip */
    private syncTitles(): void {
        for (const item of this.querySelectorAll<HTMLElement>(".tl-nav-item")) {
            if (this.collapsed && !item.title) {
                const label = item.querySelector(":scope > span:not(.tl-badge)") ?? item;
                item.title = label.textContent?.trim().replace(/\s+/g, " ") ?? "";
                this.titled.add(item);
            } else if (!this.collapsed && this.titled.has(item)) {
                item.removeAttribute("title");
                this.titled.delete(item);
            }
        }
    }

    private onClick = (event: MouseEvent): void => {
        const item = (event.target as HTMLElement).closest?.(".tl-nav-item") as HTMLElement | null;
        if (!item || !this.contains(item)) return;
        /* a sub-group in the rail: widen first, its entries are hidden there */
        if (item.matches(".tl-nav-sub > summary") && this.collapsed && !matchMedia(NARROW).matches) {
            this.toggleCollapsed(false);
            return;
        }
        if (item.tagName === "SUMMARY") return;
        const panel = item.dataset.panel;
        if (panel) {
            this.active = panel;
            this.dispatchEvent(new CustomEvent("tab-change", { detail: { panel }, bubbles: true }));
        }
        if (this.open) this.toggleDrawer(false);
    };

    private onKeydown = (event: KeyboardEvent): void => {
        if (event.key === "Escape" && this.open) this.toggleDrawer(false);
    };

    render() {
        const chevrons = svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>`;
        return html`
            <div class="scrim" @click=${() => this.toggleDrawer(false)}></div>
            <div class="panel" part="panel">
                <nav aria-label=${this.label} part="nav"><slot></slot></nav>
                <div class="foot">
                    <button
                        class="collapse"
                        part="collapse"
                        aria-label=${this.collapsed ? "Expand navigation" : "Collapse navigation"}
                        title=${this.collapsed ? "Expand" : "Collapse"}
                        aria-expanded=${String(!this.collapsed)}
                        @click=${() => this.toggleCollapsed()}
                    >
                        ${chevrons}
                    </button>
                </div>
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "teals-sidenav": TealsSidenav;
    }
}
