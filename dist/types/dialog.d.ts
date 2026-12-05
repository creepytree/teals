import "./teals-button.js";
import "./teals-select.js";
import "./teals-textarea.js";
import "./teals-icon-button.js";
import type { TealsButton } from "./teals-button.js";
export interface ConfirmOptions {
    title?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
}
export interface PromptOptions {
    title?: string;
    placeholder?: string;
    value?: string;
    confirmLabel?: string;
    cancelLabel?: string;
}
export interface ModalAction {
    label: string;
    variant?: TealsButton["variant"];
    danger?: boolean;
    onClick?: (dialog: HTMLDialogElement) => void;
    close?: boolean;
}
export interface ModalOptions {
    title?: string;
    content?: string | Node;
    actions?: ModalAction[];
    dismissable?: boolean;
}
export declare function modal(opts?: ModalOptions): HTMLDialogElement;
export declare function confirm(message: string, opts?: ConfirmOptions): Promise<boolean>;
export declare function prompt(message: string, opts?: PromptOptions): Promise<string | null>;
export interface FormField {
    name: string;
    label?: string;
    type?: string;
    value?: string | number | boolean | string[] | [string, string][];
    placeholder?: string;
    hint?: string;
    required?: boolean;
    min?: number;
    max?: number;
    step?: number;
    options?: {
        value: string;
        label: string;
    }[];
    rows?: number;
    autosize?: boolean;
    keyLabel?: string;
    valueLabel?: string;
    addLabel?: string;
    mono?: boolean;
    validate?: (value: FormValue, values: Record<string, FormValue>) => string | null | void;
}
export type FormValue = string | number | boolean | null | [string, string][];
export interface FormOptions {
    title?: string;
    fields: FormField[];
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
}
export declare function form(message: string, opts: FormOptions): Promise<Record<string, FormValue> | null>;
