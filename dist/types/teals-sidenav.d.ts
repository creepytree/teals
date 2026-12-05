import { LitElement } from "./lit-vendor.js";
export declare class TealsSidenav extends LitElement {
    /** The active panel, for entries that switch panels (`data-panel`). */
    active: string;
    /** Desktop icon rail. Restored from storage per app slug. */
    collapsed: boolean;
    /** Narrow viewports: the off-canvas drawer is open. */
    open: boolean;
    /** Accessible name of the navigation landmark. */
    label: string;
    private titled;
    static styles: import("lit").CSSResult[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(): void;
    updated(): void;
    /** Open, close or toggle the off-canvas drawer (narrow viewports). */
    toggleDrawer(force?: boolean): void;
    /** Collapse to (or expand from) the desktop icon rail; remembered per app slug. */
    toggleCollapsed(force?: boolean): void;
    private panelItems;
    private markCurrentLink;
    private syncPanels;
    private syncTitles;
    private onClick;
    private onKeydown;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        "teals-sidenav": TealsSidenav;
    }
}
