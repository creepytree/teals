import { LitElement } from "./lit-vendor.js";
import "./teals-accent-picker.js";
import "./teals-flavor-picker.js";
import "./teals-theme-toggle.js";
import "./teals-icon-button.js";
export declare class TealsNavbar extends LitElement {
    brand: string;
    /** Which brand parts glow in the accent: "logo", "title" or "logo title". */
    glow: string;
    logoutHref: string;
    private hasSidenav;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    private syncSidenav;
    private onLogoChange;
    private openSidenav;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "teals-navbar": TealsNavbar;
    }
}
