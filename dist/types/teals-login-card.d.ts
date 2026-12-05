import { LitElement } from "./lit-vendor.js";
export declare class TealsLoginCard extends LitElement {
    brand: string;
    action: string;
    error: string;
    subtitle: string;
    /** Which brand parts glow in the accent: "logo", "title" or "logo title". */
    glow: string;
    private logo;
    private titleContent;
    connectedCallback(): void;
    protected createRenderRoot(): this;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "teals-login-card": TealsLoginCard;
    }
}
