/* <teals-icon-button> — the square .icon-btn from the classic apps.
   Set `icon` to a registered icon name for the common case, or slot your own
   svg (anything 18px-ish). Set label for the tooltip and screen readers. When
   href is set it renders a link instead. With `toggle`, a click flips
   `active` and emits "toggle-change" {active}. `circle` makes it round,
   `small` shrinks it to 28px (chat action size). `loading` swaps
   the icon for a spinner and makes the button inert. `variant="soft"` /
   `"soft-danger"` gives the colored-wash-at-rest look (pair soft with a
   tl-* color class to retint), matching teals-button.

   Themable from outside via custom properties (they inherit through slots):
     --tl-icon-btn-color / --tl-icon-btn-border / --tl-icon-btn-hover-bg

   <teals-icon-button icon="log-out" label="Logout" href="/logout"></teals-icon-button>
   <teals-icon-button variant="soft" class="tl-warn" icon="upload" label="Unload"></teals-icon-button>
   <teals-icon-button label="Resend" circle small><svg ...></svg></teals-icon-button> */

import { css, html, LitElement, nothing } from "./lit-vendor.js";
import { customElement, property } from "./lit-vendor.js";
import { hostHidden } from "./host-hidden.js";
import "./teals-icon.js";

@customElement("teals-icon-button")
export class TealsIconButton extends LitElement {
    @property() variant: "default" | "soft" | "soft-danger" = "default";
    @property() label = "";
    @property() icon = "";
    @property() href = "";
    @property({ type: Boolean, reflect: true }) active = false;
    @property({ type: Boolean }) toggle = false;
    @property({ type: Boolean, reflect: true }) circle = false;
    @property({ type: Boolean, reflect: true }) small = false;
    @property({ type: Boolean, reflect: true }) loading = false;

    static styles = [
        css`
            :host {
                display: inline-flex;
            }

            button,
            a {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 36px;
                height: 36px;
                border-radius: var(--radius);
                border: 1px solid var(--tl-icon-btn-border, var(--border));
                background: none;
                color: var(--tl-icon-btn-color, var(--text-muted));
                cursor: pointer;
                font: inherit;
                transition:
                    background var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    border-color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            button:focus-visible,
            a:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            ::slotted(svg),
            slot {
                width: 18px;
                height: 18px;
            }

            :host([circle]) button,
            :host([circle]) a {
                border-radius: 50%;
            }

            /* soft: colored icon on a translucent wash at rest, border on hover
               (mirrors teals-button's soft / soft-danger variants) */
            :host([variant="soft"]) button,
            :host([variant="soft"]) a {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: transparent;
                color: var(--tl-accent, var(--accent));
            }

            :host([variant="soft"]) button:hover,
            :host([variant="soft"]) a:hover {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent, var(--accent));
                color: var(--tl-accent, var(--accent));
            }

            :host([variant="soft-danger"]) button,
            :host([variant="soft-danger"]) a {
                background: var(--danger-soft);
                border-color: transparent;
                color: var(--danger);
            }

            :host([variant="soft-danger"]) button:hover,
            :host([variant="soft-danger"]) a:hover {
                background: var(--danger-soft);
                border-color: var(--danger);
                color: var(--danger);
            }

            :host([small]) button,
            :host([small]) a {
                width: 28px;
                height: 28px;
            }

            :host([small]) ::slotted(svg),
            :host([small]) slot {
                width: 14px;
                height: 14px;
            }

            button:hover,
            a:hover {
                background: var(--tl-icon-btn-hover-bg, var(--bg-hover));
                color: var(--tl-icon-btn-hover-color, var(--text));
            }

            :host([active]) button,
            :host([active]) a {
                background: var(--tl-accent-soft, var(--accent-soft));
                border-color: var(--tl-accent, var(--accent));
                color: var(--tl-accent, var(--accent));
            }

            :host([loading]) button {
                cursor: default;
                pointer-events: none;
            }

            .spinner {
                width: 14px;
                height: 14px;
                border: 2px solid transparent;
                border-top-color: currentColor;
                border-right-color: currentColor;
                border-radius: 50%;
                animation: tl-btn-spin 0.7s linear infinite;
            }

            :host([small]) .spinner {
                width: 11px;
                height: 11px;
                border-width: 1.5px;
            }

            @keyframes tl-btn-spin {
                to {
                    transform: rotate(360deg);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .spinner {
                    animation-duration: 2.4s;
                }
            }
        `,
        hostHidden,
    ];

    private onClick(): void {
        if (this.loading || !this.toggle) return;
        this.active = !this.active;
        this.dispatchEvent(new CustomEvent("toggle-change", { detail: { active: this.active }, bubbles: true }));
    }

    render() {
        const inner = this.loading
            ? html`<span class="spinner" aria-hidden="true"></span>`
            : this.icon
              ? html`<teals-icon name=${this.icon} size=${this.small ? "14px" : "18px"}></teals-icon>`
              : html`<slot></slot>`;
        return this.href
            ? html`<a part="button" href=${this.href} title=${this.label} aria-label=${this.label}>${inner}</a>`
            : html`<button
                  part="button"
                  title=${this.label}
                  aria-label=${this.label}
                  aria-pressed=${this.toggle ? String(this.active) : nothing}
                  aria-busy=${this.loading ? "true" : nothing}
                  @click=${this.onClick}
              >
                  ${inner}
              </button>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "teals-icon-button": TealsIconButton;
    }
}
