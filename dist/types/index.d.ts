import "./theme.js";
import "./teals-button.js";
import "./teals-icon.js";
import "./teals-icon-button.js";
import "./teals-accent-picker.js";
import "./teals-flavor-picker.js";
import "./teals-theme-toggle.js";
import "./teals-navbar.js";
import "./teals-tabs.js";
import "./teals-subtabs.js";
import "./teals-footer.js";
import "./teals-login-card.js";
import "./teals-textarea.js";
import "./teals-log-view.js";
import "./teals-progress.js";
import "./teals-search.js";
import "./teals-dots.js";
import "./teals-chat-message.js";
import "./teals-select.js";
import "./teals-table.js";
import "./teals-tooltip.js";
import "./teals-popover.js";
import "./teals-sidenav.js";
import { ACCENTS, applyAccent, applyFlavor, applyTheme, clearFlavor, currentTheme, FLAVORS, resolvedTheme, THEMES } from "./theme.js";
import { toast } from "./toast.js";
import { confirm, form, modal, prompt } from "./dialog.js";
import { registerIcon, registerIcons } from "./icons.js";
import { anchor } from "./anchor.js";
export { ACCENTS, applyAccent, applyFlavor, applyTheme, clearFlavor, currentTheme, FLAVORS, resolvedTheme, THEMES, } from "./theme.js";
export type { ThemeName } from "./theme.js";
export { toast } from "./toast.js";
export { confirm, form, modal, prompt } from "./dialog.js";
export { registerIcon, registerIcons, getIcon } from "./icons.js";
export { anchor } from "./anchor.js";
export type { AnchorHandle, AnchorOptions, Placement } from "./anchor.js";
declare global {
    interface Window {
        teals: {
            toast: typeof toast;
            confirm: typeof confirm;
            prompt: typeof prompt;
            form: typeof form;
            modal: typeof modal;
            registerIcon: typeof registerIcon;
            registerIcons: typeof registerIcons;
            applyAccent: typeof applyAccent;
            ACCENTS: typeof ACCENTS;
            applyFlavor: typeof applyFlavor;
            clearFlavor: typeof clearFlavor;
            FLAVORS: typeof FLAVORS;
            applyTheme: typeof applyTheme;
            currentTheme: typeof currentTheme;
            resolvedTheme: typeof resolvedTheme;
            THEMES: typeof THEMES;
            anchor: typeof anchor;
        };
    }
}
