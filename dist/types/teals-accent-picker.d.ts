import { LitElement } from "./lit-vendor.js";
export declare class TealsAccentPicker extends LitElement {
    private open;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    private onOutsideClick;
    private pick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "teals-accent-picker": TealsAccentPicker;
    }
}
