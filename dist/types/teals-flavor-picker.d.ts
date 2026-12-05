import { LitElement } from "./lit-vendor.js";
export declare class TealsFlavorPicker extends LitElement {
    private open;
    private current;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    private onOutsideClick;
    private pick;
    private isActive;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "teals-flavor-picker": TealsFlavorPicker;
    }
}
