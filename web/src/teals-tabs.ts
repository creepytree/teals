/* <teals-tabs> / <teals-tab> — the navbar tab strip.
   Each tab names a panel; the strip toggles .active on matching
   [data-tab-panel] sections in the page and emits "tab-change".

   <teals-tabs active="dashboard">
       <teals-tab panel="dashboard">Dashboard</teals-tab>
       <teals-tab panel="log">Log</teals-tab>
   </teals-tabs>
   ...
   <section data-tab-panel="dashboard" class="tl-tab-panel">...</section> */

import { css, html, LitElement } from "./lit-vendor.js";
import { customElement, property } from "./lit-vendor.js";
import { hostHidden } from "./host-hidden.js";

@customElement("teals-tab")
export class TealsTab extends LitElement {
    @property() panel = "";
    @property({ type: Boolean, reflect: true }) active = false;

    static styles = [
        css`
            :host {
                display: inline-flex;
            }

            button {
                background: none;
                border: none;
                color: var(--text-muted);
                font: inherit;
                padding: 7px 14px;
                border-radius: var(--radius);
                white-space: nowrap;
                cursor: pointer;
                transition:
                    background var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    color var(--tl-dur-fast, 0.15s) var(--tl-ease, ease),
                    box-shadow var(--tl-dur, 0.2s) var(--tl-ease, ease);
            }

            button:hover {
                background: var(--bg-hover);
                color: var(--text);
            }

            button:focus-visible {
                outline: none;
                box-shadow: var(--focus-ring);
            }

            :host([active]) button {
                background: var(--tl-accent-soft, var(--accent-soft));
                color: var(--tl-accent, var(--accent));
            }
        `,
        hostHidden,
    ];

    render() {
        return html`<button part="tab"><slot></slot></button>`;
    }
}

@customElement("teals-tabs")
export class TealsTabs extends LitElement {
    @property() active = "";

    static styles = [
        css`
            /* The strip scrolls inside itself instead of widening the page: min-width
               0 lets it shrink below its content. Same treatment the navbar gives its
               tabs region, for a strip placed in content. */
            :host {
                display: flex;
                gap: 4px;
                flex: 1;
                min-width: 0;
                overflow-x: auto;
                scrollbar-width: none;
            }

            :host::-webkit-scrollbar {
                display: none;
            }
        `,
        hostHidden,
    ];

    connectedCallback(): void {
        super.connectedCallback();
        this.addEventListener("click", this.onTabClick);
    }

    firstUpdated(): void {
        /* default to the first tab when nothing is preselected */
        if (!this.active) {
            const first = this.querySelector("teals-tab");
            if (first) this.active = first.panel;
        }
        this.sync();
    }

    updated(): void {
        this.sync();
    }

    private onTabClick = (event: Event): void => {
        const tab = (event.target as HTMLElement).closest("teals-tab");
        if (!tab || !tab.panel) return;
        this.active = tab.panel;
        this.dispatchEvent(new CustomEvent("tab-change", { detail: { panel: tab.panel }, bubbles: true }));
    };

    private sync(): void {
        for (const tab of this.querySelectorAll("teals-tab")) {
            tab.active = tab.panel === this.active;
        }
        /* panels live in the page, not in the component */
        for (const panel of document.querySelectorAll<HTMLElement>("[data-tab-panel]")) {
            panel.classList.toggle("active", panel.dataset.tabPanel === this.active);
        }
    }

    render() {
        return html`<slot></slot>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "teals-tab": TealsTab;
        "teals-tabs": TealsTabs;
    }
}
