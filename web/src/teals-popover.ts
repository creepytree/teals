/* <teals-popover> — an anchored panel primitive: the trigger + light-dismiss +
   positioning that lived only inside <teals-select>, generalized to hold
   arbitrary content. Use it for menus, filter panels, "count" popups — anything
   that hangs off a control and must sit *above* scrolling/overflow-clipped
   ancestors.

   <teals-popover placement="bottom-end">
       <teals-button slot="trigger" variant="outline">Quants ▾</teals-button>
       <div>…any content…</div>
   </teals-popover>

   The panel renders in the top layer (native `popover`), so a scrollable table
   can't clip it. Light-dismiss (outside-click / Esc, NOT scroll), same-trigger
   toggle, and flip-when-short-on-space are built in. Emits a bubbling
   "popover-toggle" {open}. Placement is `<main>-<align>`:
   main = top | bottom | left | right, align = start | end (default bottom-start).

   Imperative control: .show() / .hide() / .toggle().

   Menus: put a .tl-menu of .tl-menu-item rows in it and the panel behaves as a
   menu — Arrow/Home/End move focus between the items, opening it from the
   keyboard focuses the first one, Escape returns focus to the trigger, and a
   click on a button or link item closes it (a label row around a switch, or an
   item with data-keep-open, leaves it open). */

import { css, html, LitElement } from "./lit-vendor.js";
import { customElement, property, query, state } from "./lit-vendor.js";
import { hostHidden } from "./host-hidden.js";
import { anchor, type AnchorHandle } from "./anchor.js";

@customElement("teals-popover")
export class TealsPopover extends LitElement {
    @property() placement:
        | "bottom-start"
        | "bottom-end"
        | "top-start"
        | "top-end"
        | "left-start"
        | "right-start" = "bottom-start";

    @state() private open = false;

    @query(".anchor") private anchor!: HTMLElement;
    @query(".panel") private panel!: HTMLElement;

    private pin: AnchorHandle | undefined;

    static styles = [
        css`
            :host {
                display: inline-flex;
                position: relative;
            }

            .anchor {
                display: inline-flex;
            }

            .panel {
                position: fixed;
                margin: 0;
                inset: auto;
                z-index: 60;
                min-width: 160px;
                max-height: min(70vh, 420px);
                overflow: auto;
                padding: 6px;
                background: var(--bg-raised);
                border: 1px solid var(--tl-accent, var(--accent));
                border-radius: var(--radius);
                box-shadow: var(--shadow);
                color: var(--text);
                opacity: 0;
                transform: translateY(-4px);
                transition: opacity 0.12s ease, transform 0.12s ease;
            }

            .panel:popover-open {
                opacity: 1;
                transform: none;
            }

            /* fallback for engines without :popover-open */
            .panel.open {
                opacity: 1;
                transform: none;
            }
        `,
        hostHidden,
    ];

    connectedCallback(): void {
        super.connectedCallback();
        document.addEventListener("click", this.onOutsideClick);
        document.addEventListener("keydown", this.onKeydown);
    }

    disconnectedCallback(): void {
        super.disconnectedCallback();
        document.removeEventListener("click", this.onOutsideClick);
        document.removeEventListener("keydown", this.onKeydown);
        this.pin?.release();
    }

    show(focusFirst = false): void {
        if (this.open) return;
        this.open = true;
        this.updateComplete.then(() => {
            /* manual popover → we own dismissal; it only buys us the top layer.
               The panel follows the trigger on scroll rather than dismissing —
               scroll is explicitly not a dismiss trigger. */
            this.pin = anchor(this.panel, this.anchor, { placement: this.placement });
            /* only now is the panel shown (anchor lifts it into the top layer) */
            if (focusFirst) this.menuItems()[0]?.focus();
            this.dispatchEvent(new CustomEvent("popover-toggle", { detail: { open: true }, bubbles: true }));
        });
    }

    hide(): void {
        if (!this.open) return;
        this.open = false;
        this.pin?.release();
        this.pin = undefined;
        this.dispatchEvent(new CustomEvent("popover-toggle", { detail: { open: false }, bubbles: true }));
    }

    toggle(): void {
        this.open ? this.hide() : this.show();
    }

    /* the focusable rows of a .tl-menu in the panel content */
    private menuItems(): HTMLElement[] {
        return [...this.querySelectorAll<HTMLElement>(":scope > .tl-menu .tl-menu-item, :scope > .tl-menu-item")].filter(
            (el) => !el.matches(":disabled, [aria-disabled='true']") && el.getClientRects().length > 0,
        );
    }

    /* detail 0 = a click synthesized from Enter/Space, i.e. opened from the keyboard */
    private onTriggerClick = (event: MouseEvent): void => {
        if (this.open) this.hide();
        else this.show(event.detail === 0);
    };

    private onPanelClick = (event: MouseEvent): void => {
        const item = (event.target as HTMLElement).closest?.(".tl-menu-item");
        if (item && item.matches("button, a") && !item.hasAttribute("data-keep-open")) {
            this.hide();
        }
    };

    private moveFocus(event: KeyboardEvent): void {
        const items = this.menuItems();
        if (!items.length) return;
        const at = items.indexOf(document.activeElement as HTMLElement);
        let next = -1;
        if (event.key === "ArrowDown") next = at < 0 ? 0 : (at + 1) % items.length;
        else if (event.key === "ArrowUp") next = at <= 0 ? items.length - 1 : at - 1;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = items.length - 1;
        if (next < 0) return;
        event.preventDefault();
        items[next].focus();
    }

    private onOutsideClick = (event: MouseEvent): void => {
        if (this.open && !event.composedPath().includes(this)) this.hide();
    };

    private onKeydown = (event: KeyboardEvent): void => {
        if (!this.open) return;
        if (event.key === "Escape") {
            const inside = this.contains(document.activeElement);
            this.hide();
            /* hand focus back to the trigger when it was inside the panel */
            if (inside) {
                const trigger = this.querySelector<HTMLElement>("[slot=trigger]");
                (trigger?.shadowRoot?.querySelector<HTMLElement>("button, a") ?? trigger)?.focus();
            }
            return;
        }
        if (this.contains(document.activeElement) || event.composedPath().includes(this)) this.moveFocus(event);
    };

    render() {
        return html`
            <span class="anchor" @click=${this.onTriggerClick}>
                <slot name="trigger"></slot>
            </span>
            <div class="panel ${this.open ? "open" : ""}" popover="manual" role="dialog" @click=${this.onPanelClick}>
                <slot></slot>
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "teals-popover": TealsPopover;
    }
}
