/* <teals-login-card> — the sign-in card. Renders into light DOM (no shadow
   root) so browser password managers and autofill keep working; its styles
   live in teals.css under .tl-login-card. The form does a classic POST to
   `action`, which the teals auth routes handle server-side.

   Logo and title work as in <teals-navbar>: children marked slot="logo" /
   slot="title" are moved into the card's brand row (light DOM has no real
   slots), and `glow` lights them.

   <teals-login-card brand="Myapp" glow="logo" action="/login" error="{{ error }}">
       <svg slot="logo" viewBox="0 0 512 512" fill="currentColor">...</svg>
   </teals-login-card> */

import { html, LitElement } from "./lit-vendor.js";
import { customElement, property } from "./lit-vendor.js";
import { setBrandMark } from "./theme.js";

@customElement("teals-login-card")
export class TealsLoginCard extends LitElement {
    @property() brand = "";
    @property() action = "/login";
    @property() error = "";
    @property() subtitle = "Sign in to continue";
    /** Which brand parts glow in the accent: "logo", "title" or "logo title". */
    @property({ reflect: true }) glow = "";

    private logo: Element | null = null;
    private titleContent: Element | null = null;

    connectedCallback(): void {
        /* take the app's slotted children before the first render replaces the content */
        this.logo ??= this.querySelector(':scope > [slot="logo"]');
        this.titleContent ??= this.querySelector(':scope > [slot="title"]');
        this.logo?.remove();
        this.titleContent?.remove();
        super.connectedCallback();
        setBrandMark(this.logo);
    }

    /* light DOM: password managers ignore fields hidden in shadow roots */
    protected createRenderRoot() {
        return this;
    }

    render() {
        return html`
            <form class="tl-login-card" method="post" action=${this.action}>
                <div class="tl-login-brand">
                    ${this.logo}
                    <h1>${this.titleContent ?? this.brand}</h1>
                </div>
                <p class="tl-login-subtitle">${this.subtitle}</p>
                ${this.error ? html`<p class="tl-form-error">${this.error}</p>` : null}
                <label>
                    Username
                    <input type="text" name="username" required autofocus autocomplete="username" />
                </label>
                <label>
                    Password
                    <input type="password" name="password" required autocomplete="current-password" />
                </label>
                <button type="submit" class="tl-login-submit">Sign in</button>
            </form>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "teals-login-card": TealsLoginCard;
    }
}
