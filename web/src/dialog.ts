/* teals.confirm(message, opts?) -> Promise<boolean>       (false on cancel/dismiss)
   teals.prompt(message, opts?)  -> Promise<string | null> (null on cancel/dismiss)
   teals.form(message, opts)     -> Promise<Record<string, value> | null>

   Imperative, promise-returning modals built on the native
   <dialog class="tl-dialog"> pattern — the same chrome the login card and
   toasts use. Each dialog is created on demand and removed from the DOM when
   it closes (no pile-up). Body text honors newlines; the prompt input is
   autofocused and Enter submits; `danger` styles the confirm button
   destructive. Reachable from classic scripts via window.teals.

   teals.confirm("Delete this model?", { danger: true }).then((ok) => { … });
   teals.prompt("Pin as:", { value: current }).then((name) => { … }); */

import "./teals-button.js";
import "./teals-select.js";
import "./teals-textarea.js";
import "./teals-icon-button.js";
import type { TealsButton } from "./teals-button.js";
import type { TealsTextarea } from "./teals-textarea.js";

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

function button(label: string, variant?: string): TealsButton {
    const el = document.createElement("teals-button") as TealsButton;
    if (variant) el.setAttribute("variant", variant);
    el.textContent = label;
    return el;
}

function openModal(fill: (dialog: HTMLDialogElement) => void): HTMLDialogElement {
    const dialog = document.createElement("dialog");
    dialog.className = "tl-dialog";
    fill(dialog);
    /* self-remove on close, however it closed (button, Enter, or Esc) */
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    document.body.appendChild(dialog);
    dialog.showModal();
    return dialog;
}

export interface ModalAction {
    label: string;
    variant?: TealsButton["variant"];
    danger?: boolean;
    /* click handler; the dialog is passed so the handler decides when to close.
       When omitted the button just closes the dialog (unless close:false). */
    onClick?: (dialog: HTMLDialogElement) => void;
    close?: boolean;
}

export interface ModalOptions {
    title?: string;
    /* a plain string renders as body text; a Node is appended as-is (a table,
       a form, whatever the app builds) */
    content?: string | Node;
    actions?: ModalAction[];
    /* allow Esc to dismiss (default true); set false for a forced choice */
    dismissable?: boolean;
}

/* Open a modal with arbitrary content on the framework's .tl-dialog chrome
   (native <dialog> → backdrop, focus-trap, Esc). Returns the <dialog> element,
   already shown and self-removing on close; call .close() to dismiss, or listen
   for its "close" event.

   teals.modal({
       title: "Quants",
       content: tableEl,
       actions: [{ label: "Close" }],
   }); */
export function modal(opts: ModalOptions = {}): HTMLDialogElement {
    const { title, content, actions = [], dismissable = true } = opts;
    const dialog = openModal((d) => {
        if (title) {
            const heading = document.createElement("h3");
            heading.textContent = title;
            d.append(heading);
        }
        if (typeof content === "string") {
            const text = document.createElement("p");
            text.className = "tl-dialog-text";
            text.textContent = content;
            d.append(text);
        } else if (content) {
            d.append(content);
        }
        if (actions.length) {
            const row = document.createElement("div");
            row.className = "tl-dialog-actions";
            for (const action of actions) {
                const btn = button(action.label, action.variant);
                if (action.danger) btn.classList.add("tl-danger");
                btn.addEventListener("click", () => {
                    if (action.onClick) action.onClick(d);
                    else if (action.close !== false) d.close();
                });
                row.append(btn);
            }
            d.append(row);
        }
    });
    if (!dismissable) dialog.addEventListener("cancel", (event) => event.preventDefault());
    return dialog;
}

export function confirm(message: string, opts: ConfirmOptions = {}): Promise<boolean> {
    const { title = "Confirm", confirmLabel = "Confirm", cancelLabel = "Cancel", danger = false } = opts;
    return new Promise((resolve) => {
        let result = false;
        const dialog = openModal((d) => {
            const heading = document.createElement("h3");
            heading.textContent = title;
            const text = document.createElement("p");
            text.className = "tl-dialog-text";
            text.textContent = message;
            const cancel = button(cancelLabel);
            cancel.addEventListener("click", () => d.close());
            const ok = button(confirmLabel, "primary");
            if (danger) ok.classList.add("tl-danger");
            ok.addEventListener("click", () => {
                result = true;
                d.close();
            });
            const actions = document.createElement("div");
            actions.className = "tl-dialog-actions";
            actions.append(cancel, ok);
            d.append(heading, text, actions);
        });
        dialog.addEventListener("close", () => resolve(result), { once: true });
    });
}

export function prompt(message: string, opts: PromptOptions = {}): Promise<string | null> {
    const { title = "Input", placeholder = "", value = "", confirmLabel = "OK", cancelLabel = "Cancel" } = opts;
    return new Promise((resolve) => {
        let result: string | null = null;
        const input = document.createElement("input");
        const dialog = openModal((d) => {
            const heading = document.createElement("h3");
            heading.textContent = title;
            const text = document.createElement("p");
            text.className = "tl-dialog-text";
            text.textContent = message;
            input.type = "text";
            input.className = "tl-dialog-input";
            input.placeholder = placeholder;
            input.value = value;
            const submit = (): void => {
                result = input.value;
                d.close();
            };
            input.addEventListener("keydown", (event) => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    submit();
                }
            });
            const cancel = button(cancelLabel);
            cancel.addEventListener("click", () => d.close());
            const ok = button(confirmLabel, "primary");
            ok.addEventListener("click", submit);
            const actions = document.createElement("div");
            actions.className = "tl-dialog-actions";
            actions.append(cancel, ok);
            d.append(heading, text, input, actions);
        });
        dialog.addEventListener("close", () => resolve(result), { once: true });
        requestAnimationFrame(() => {
            input.focus();
            input.select();
        });
    });
}

/* ---- form(): the multi-field prompt ----------------------------------- */

export interface FormField {
    /* key in the resolved object */
    name: string;
    label?: string;
    /* "select" renders a <teals-select>; "textarea" a <teals-textarea>;
       "checkbox" a switchless checkbox row; "pairs" a repeating key/value row
       list; "static" a read-only block that is shown but never resolved;
       anything else is passed through as an <input type="…"> (text, number,
       password, email, url, date, …) */
    type?: string;
    /* a [key, value][] for type: "pairs"; for type: "static" a string, a
       string[] (one line each) or a [key, value][] (read-only pairs rows) */
    value?: string | number | boolean | string[] | [string, string][];
    placeholder?: string;
    /* help text under the control (.tl-hint); doubles as the error slot */
    hint?: string;
    required?: boolean;
    /* enforced at submit (native constraint validation), not just presentational */
    min?: number;
    max?: number;
    step?: number;
    /* for type: "select" */
    options?: { value: string; label: string }[];
    /* for type: "textarea" — height in lines (the minimum when autosizing) */
    rows?: number;
    /* for type: "textarea" — grow with the content */
    autosize?: boolean;
    /* for type: "pairs" — column headings over the key / value inputs */
    keyLabel?: string;
    valueLabel?: string;
    /* for type: "pairs" — the add-row button text */
    addLabel?: string;
    /* for type: "static" — render the value in the monospace face */
    mono?: boolean;
    /* return a message to hold the dialog open and flag the field */
    validate?: (value: FormValue, values: Record<string, FormValue>) => string | null | void;
}

/* a blank optional number resolves null — "left blank" stays
   distinguishable from a typed 0; a "pairs" field resolves [key, value][] */
export type FormValue = string | number | boolean | null | [string, string][];

export interface FormOptions {
    title?: string;
    fields: FormField[];
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
}

/* Promise-returning multi-field dialog — prompt() for more than one input.
   Resolves an object keyed by field `name`, or null on cancel/dismiss. A
   number field resolves a number (null when left blank, so an optional number
   stays distinguishable from a typed 0), a checkbox a boolean, everything else
   a string, a pairs field an array of [key, value] (fully blank rows
   dropped); a static field is display-only and absent from the result.
   `required`, the control's own constraints (min/max/step, type
   email/url) and a field's `validate` hold the dialog open and tint the
   field.

   teals.form("Pin this model:", {
       title: "Pin",
       fields: [
           { name: "num_ctx", label: "Context length", type: "number", min: 1 },
           { name: "kind", label: "Type", type: "select",
             options: [{ value: "", label: "Auto-detect" }] },
       ],
   }).then((values) => { if (values) pin(values.num_ctx, values.kind); }); */
export function form(message: string, opts: FormOptions): Promise<Record<string, FormValue> | null> {
    const { title = "Input", fields, confirmLabel = "OK", cancelLabel = "Cancel", danger = false } = opts;
    return new Promise((resolve) => {
        let result: Record<string, FormValue> | null = null;
        /* per field: its .tl-field wrapper, its hint node, and a value reader */
        const rows: {
            field: FormField;
            wrap: HTMLElement;
            hint: HTMLElement | null;
            read: () => FormValue;
            /* native control, when there is one — its constraint validation
               (min/max/step/type) is what enforces those field options. A
               getter: <teals-textarea> renders its <textarea> after connect */
            control: () => HTMLInputElement | HTMLTextAreaElement | null;
        }[] = [];
        let first: HTMLElement | null = null;

        const dialog = openModal((d) => {
            const heading = document.createElement("h3");
            heading.textContent = title;
            d.append(heading);
            /* a title-only dialog should not carry a blank paragraph's margin */
            if (message) {
                const text = document.createElement("p");
                text.className = "tl-dialog-text";
                text.textContent = message;
                d.append(text);
            }

            const stack = document.createElement("div");
            stack.className = "tl-stack tl-dialog-fields";

            for (const field of fields) {
                if (field.type === "static") {
                    stack.append(staticField(field));
                    continue;
                }
                /* a <div>, never a <label>: <teals-select> is not labelable, so
                   a wrapping <label> would associate with nothing */
                const wrap = document.createElement("div");
                wrap.className = "tl-field";
                const labelText = document.createElement("span");
                labelText.className = "tl-label";
                labelText.textContent = field.label ?? field.name;
                wrap.append(labelText);

                let read: () => FormValue;
                let control: () => HTMLInputElement | HTMLTextAreaElement | null = () => null;
                if (field.type === "select") {
                    const select = document.createElement("teals-select");
                    select.setAttribute("name", field.name);
                    select.setAttribute("label", field.label ?? field.name);
                    if (field.placeholder) select.setAttribute("placeholder", field.placeholder);
                    for (const opt of field.options ?? []) {
                        const option = document.createElement("option");
                        option.value = opt.value;
                        option.textContent = opt.label;
                        select.append(option);
                    }
                    if (field.value !== undefined) select.setAttribute("value", String(field.value));
                    wrap.append(select);
                    read = () => (select as unknown as { value: string }).value ?? "";
                } else if (field.type === "textarea") {
                    const area = document.createElement("teals-textarea") as TealsTextarea;
                    area.label = field.label ?? field.name;
                    if (field.placeholder) area.placeholder = field.placeholder;
                    if (field.rows !== undefined) area.rows = field.rows;
                    area.autosize = field.autosize === true;
                    area.value = field.value === undefined ? "" : String(field.value);
                    wrap.append(area);
                    control = () => area.textarea;
                    read = () => area.value;
                } else if (field.type === "pairs") {
                    const pairs = pairsControl(field, () => submit());
                    wrap.append(pairs.el);
                    read = pairs.read;
                } else if (field.type === "checkbox") {
                    const box = document.createElement("input");
                    box.type = "checkbox";
                    box.checked = field.value === true;
                    /* control before the text for a checkbox row */
                    wrap.classList.add("tl-field-row");
                    wrap.prepend(box);
                    control = () => box;
                    read = () => box.checked;
                } else {
                    const input = document.createElement("input");
                    input.type = field.type ?? "text";
                    if (field.placeholder) input.placeholder = field.placeholder;
                    if (field.min !== undefined) input.min = String(field.min);
                    if (field.max !== undefined) input.max = String(field.max);
                    if (field.step !== undefined) input.step = String(field.step);
                    input.value = field.value === undefined ? "" : String(field.value);
                    input.addEventListener("keydown", (event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            submit();
                        }
                    });
                    wrap.append(input);
                    control = () => input;
                    /* blank number -> null, so an optional numeric field can be
                       left empty without being read as a typed 0 */
                    read = () =>
                        field.type === "number"
                            ? input.value.trim() === ""
                                ? null
                                : Number(input.value)
                            : input.value;
                }
                if (!first) first = wrap.querySelector("input, teals-textarea, teals-select");

                let hint: HTMLElement | null = null;
                if (field.hint) {
                    hint = document.createElement("span");
                    hint.className = "tl-hint";
                    hint.textContent = field.hint;
                    wrap.append(hint);
                }
                rows.push({ field, wrap, hint, read, control });
                stack.append(wrap);
            }

            const submit = (): void => {
                const values: Record<string, FormValue> = {};
                for (const row of rows) values[row.field.name] = row.read();
                let ok = true;
                for (const row of rows) {
                    const value = values[row.field.name];
                    let error: string | null = null;
                    const control = row.control();
                    if (
                        row.field.required &&
                        (value === "" ||
                            value === null ||
                            value === false ||
                            Number.isNaN(value) ||
                            (Array.isArray(value) && value.length === 0))
                    ) {
                        error = "Required.";
                    } else if (control && !control.checkValidity()) {
                        /* min / max / step / type=email|url — the dialog never
                           does a native submit, so run the check by hand */
                        error = control.validationMessage;
                    } else if (row.field.validate) {
                        error = row.field.validate(value, values) ?? null;
                    }
                    setError(row, error);
                    if (error) ok = false;
                }
                if (!ok) return;
                result = values;
                d.close();
            };

            const cancel = button(cancelLabel);
            cancel.addEventListener("click", () => d.close());
            const ok = button(confirmLabel, "primary");
            if (danger) ok.classList.add("tl-danger");
            ok.addEventListener("click", submit);
            const actions = document.createElement("div");
            actions.className = "tl-dialog-actions";
            actions.append(cancel, ok);
            d.append(stack, actions);
        });

        dialog.addEventListener("close", () => resolve(result), { once: true });
        requestAnimationFrame(() => first?.focus());
    });
}

/* the "pairs" field: a grid of key / value inputs with a remove button per
   row and an add button under it. Starts with one empty row so the inputs
   are visible; Enter in any input submits like every single-line field. */
const REMOVE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

function pairsControl(
    field: FormField,
    submit: () => void
): { el: HTMLElement; read: () => [string, string][] } {
    const keyLabel = field.keyLabel ?? "Key";
    const valueLabel = field.valueLabel ?? "Value";
    const el = document.createElement("div");
    el.className = "tl-pairs";
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", field.label ?? field.name);

    const head = document.createElement("div");
    head.className = "tl-pairs-head";
    head.setAttribute("aria-hidden", "true");
    for (const text of [keyLabel, valueLabel]) {
        const span = document.createElement("span");
        span.textContent = text;
        head.append(span);
    }
    const list = document.createElement("div");
    list.className = "tl-pairs-list";

    const input = (value: string, label: string, placeholder: string): HTMLInputElement => {
        const el = document.createElement("input");
        el.type = "text";
        el.value = value;
        el.placeholder = placeholder;
        el.setAttribute("aria-label", label);
        el.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                submit();
            }
        });
        return el;
    };

    const addRow = (key = "", value = ""): HTMLInputElement => {
        const row = document.createElement("div");
        row.className = "tl-pairs-row";
        const k = input(key, keyLabel, field.placeholder ?? "");
        const v = input(value, valueLabel, "");
        /* the framework ships no icons, so the cross is inline */
        const remove = document.createElement("teals-icon-button");
        remove.setAttribute("small", "");
        remove.setAttribute("label", "Remove row");
        remove.innerHTML = REMOVE_SVG;
        remove.addEventListener("click", () => {
            /* hand focus to a neighbouring row before this one (and the
               focused button in it) leaves the DOM; never leave zero rows */
            const next = row.nextElementSibling ?? row.previousElementSibling;
            row.remove();
            if (!list.children.length) addRow();
            (next ?? list.firstElementChild)?.querySelector("input")?.focus();
        });
        row.append(k, v, remove);
        list.append(row);
        return k;
    };

    const initial = Array.isArray(field.value) ? field.value : [];
    for (const [key, value] of initial) addRow(String(key ?? ""), String(value ?? ""));
    if (!initial.length) addRow();

    const add = button(field.addLabel ?? "Add");
    add.className = "tl-pairs-add";
    add.addEventListener("click", () => addRow().focus());

    el.append(head, list, add);

    const read = (): [string, string][] =>
        [...list.querySelectorAll<HTMLElement>(".tl-pairs-row")]
            .map((row) => {
                const [k, v] = row.querySelectorAll("input");
                return [k.value, v.value] as [string, string];
            })
            .filter(([k, v]) => k.trim() !== "" || v.trim() !== "");
    return { el, read };
}

/* the "static" field: what applies besides the user's input, shown and never
   resolved. Each value sits in a dashed, muted box with an input's geometry,
   so it reads as part of the form but plainly not editable; [key, value][]
   rows use the .tl-pairs-row tracks and line up with an editable pairs field. */
function staticField(field: FormField): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "tl-field";
    const labelText = document.createElement("span");
    labelText.className = "tl-label";
    labelText.textContent = field.label ?? field.name;

    const box = (text: string): HTMLElement => {
        const el = document.createElement("div");
        el.className = field.mono ? "tl-static mono" : "tl-static";
        el.textContent = text;
        return el;
    };

    const value = field.value;
    let body: HTMLElement;
    const isPairs =
        Array.isArray(value) && value.length > 0 && value.every((item) => Array.isArray(item));
    if (isPairs) {
        body = document.createElement("div");
        body.className = "tl-static-pairs";
        for (const [key, val] of value as [string, string][]) {
            const row = document.createElement("div");
            row.className = "tl-pairs-row";
            row.append(box(String(key ?? "")), box(String(val ?? "")));
            body.append(row);
        }
    } else {
        const lines = Array.isArray(value)
            ? (value as unknown[]).map(String)
            : value === undefined || value === ""
              ? []
              : [String(value)];
        /* empty: the placeholder (or a dash), so the label never hangs alone */
        body = box(lines.length ? lines.join("\n") : (field.placeholder ?? "—"));
        if (!lines.length) body.classList.add("empty");
    }
    wrap.append(labelText, body);

    if (field.hint) {
        const hint = document.createElement("span");
        hint.className = "tl-hint";
        hint.textContent = field.hint;
        wrap.append(hint);
    }
    return wrap;
}

/* flag (or clear) one field: .invalid on the wrapper, the message in the hint
   slot — a hint node is created on demand so a field without one can still
   report an error, and the original hint comes back when it validates */
function setError(
    row: { field: FormField; wrap: HTMLElement; hint: HTMLElement | null },
    error: string | null
): void {
    row.wrap.classList.toggle("invalid", Boolean(error));
    if (!error && !row.field.hint) {
        row.hint?.remove();
        row.hint = null;
        return;
    }
    if (!row.hint) {
        row.hint = document.createElement("span");
        row.hint.className = "tl-hint";
        row.wrap.append(row.hint);
    }
    row.hint.textContent = error ?? row.field.hint ?? "";
}
