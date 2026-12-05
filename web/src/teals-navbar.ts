/* <teals-navbar> — the app header: logo + title, tabs region, actions region.
   The flavor + accent pickers are built in; a logout button appears when logout-href is set.
   With a <teals-sidenav> on the page, a menu button before the brand opens it below 900px.
   The framework ships no logo: the app slots its own, and `glow` lights the logo,
   the title or both in the accent.

   <teals-navbar brand="Myapp" glow="logo" logout-href="/logout">
       <svg slot="logo" viewBox="0 0 512 512" fill="currentColor">...</svg>
       <teals-tabs>...</teals-tabs>                    (default slot)
       <teals-icon-button slot="actions" ...>...</teals-icon-button>
   </teals-navbar> */

import { css, html, LitElement, svg } from "./lit-vendor.js";
import { customElement, property, state } from "./lit-vendor.js";
import { hostHidden } from "./host-hidden.js";
import { setBrandMark } from "./theme.js";
import "./teals-accent-picker.js";
import "./teals-flavor-picker.js";
import "./teals-theme-toggle.js";
import "./teals-icon-button.js";

@customElement("teals-navbar")
export class TealsNavbar extends LitElement {
    @property() brand = "";
    /** Which brand parts glow in the accent: "logo", "title" or "logo title". */
    @property({ reflect: true }) glow = "";
    @property({ attribute: "logout-href" }) logoutHref = "";

    @state() private hasSidenav = false;

    static styles = [
        css`
            :host {
                display: block;
            }

            header {
                display: flex;
                align-items: center;
                gap: 24px;
                padding: 12px 22px;
                border-bottom: 1px solid var(--border);
                background: var(--tl-navbar-bg);
            }

            /* opens the <teals-sidenav> drawer; only where the drawer is off-canvas */
            .menu {
                display: none;
                margin-right: -12px;
            }

            @media (max-width: 900px) {
                .menu {
                    display: inline-flex;
                }
            }

            .brand {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .brand h1 {
                margin: 0;
                font-size: 1.25rem;
                font-weight: 650;
                letter-spacing: 0.02em;
            }

            /* the app's logo: the graphic accent (brighter than text on a light page)
               for an svg drawn in currentColor; tone classes do not recolor the brand */
            ::slotted([slot="logo"]) {
                display: block;
                width: 28px;
                height: 28px;
                flex-shrink: 0;
                color: var(--accent-mark, var(--accent));
                object-fit: contain;
            }

            /* the glow follows the shape (drop-shadow reads the alpha) */
            :host([glow~="logo"]) ::slotted([slot="logo"]) {
                filter: var(--tl-glow-logo);
            }

            :host([glow~="title"]) h1 {
                text-shadow: var(--tl-glow-title);
            }

            /* The tab strip scrolls inside the bar instead of widening the page:
               min-width 0 lets the flex item shrink below its content. */
            .tabs-region {
                display: flex;
                gap: 4px;
                flex: 1;
                min-width: 0;
                overflow-x: auto;
                scrollbar-width: none;
            }

            .tabs-region::-webkit-scrollbar {
                display: none;
            }

            .actions {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-shrink: 0;
            }

            /* narrow: keep the brand, tabs and actions on one line by giving up
               the wide gaps and the wordmark rather than by wrapping */
            @media (max-width: 720px) {
                header {
                    gap: 12px;
                    padding: 10px 12px;
                }

                .brand h1 {
                    display: none;
                }
            }
        `,
        hostHidden,
    ];

    connectedCallback(): void {
        super.connectedCallback();
        this.syncSidenav();
        window.addEventListener("teals-sidenav-change", this.syncSidenav);
    }

    disconnectedCallback(): void {
        super.disconnectedCallback();
        window.removeEventListener("teals-sidenav-change", this.syncSidenav);
    }

    private syncSidenav = (): void => {
        /* a disconnecting sidenav fires before it leaves the DOM; re-check after */
        queueMicrotask(() => (this.hasSidenav = !!document.querySelector("teals-sidenav")));
    };

    private onLogoChange(event: Event): void {
        setBrandMark((event.target as HTMLSlotElement).assignedElements()[0] ?? null);
    }

    private openSidenav(): void {
        document.querySelector("teals-sidenav")?.toggleDrawer();
    }

    render() {
        const menuIcon = svg`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
            </svg>`;
        const logoutIcon = svg`
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
            </svg>`;

        return html`
            <header>
                ${this.hasSidenav
                    ? html`<teals-icon-button class="menu" label="Menu" @click=${this.openSidenav}>${menuIcon}</teals-icon-button>`
                    : null}
                <div class="brand">
                    <slot name="logo" @slotchange=${this.onLogoChange}></slot>
                    <h1><slot name="title">${this.brand}</slot></h1>
                </div>
                <nav class="tabs-region">
                    <slot></slot>
                </nav>
                <div class="actions">
                    <slot name="actions"></slot>
                    <teals-theme-toggle></teals-theme-toggle>
                    <teals-flavor-picker></teals-flavor-picker>
                    <teals-accent-picker></teals-accent-picker>
                    ${this.logoutHref
                        ? html`<teals-icon-button label="Logout" href=${this.logoutHref}>${logoutIcon}</teals-icon-button>`
                        : null}
                </div>
            </header>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "teals-navbar": TealsNavbar;
    }
}
