import { LitElement } from "./lit-vendor.js";
import "./teals-tabs.js";
export declare class TealsSubtabs extends LitElement {
    active: string;
    heading: string;
    boxed: boolean;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    firstUpdated(): void;
    updated(): void;
    private onTabClick;
    private sync;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "teals-subtabs": TealsSubtabs;
    }
}
