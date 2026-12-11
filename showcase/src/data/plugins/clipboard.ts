import type { ButtonTone } from "@/screens/plugins/parts/ToneButton";

/** Origem do texto copiado/recortado. */
export type ClipboardSource =
  | { kind: "text"; value: string; emphasis?: boolean }
  | { kind: "code"; value: string }
  | { kind: "textarea"; value: string }
  | { kind: "input"; value: string; readOnly?: boolean }
  | { kind: "input-group"; value: string };

export type ClipboardExample = {
  id: string;
  title: string;
  /** Descrição como lista de trechos; trechos `code: true` aparecem em `<code>`. */
  description: { text: string; code?: boolean }[];
  source: ClipboardSource;
  action: "copy" | "cut";
  buttonLabel: string;
  buttonTone: ButtonTone;
};

export const CLIPBOARD_EXAMPLES: ClipboardExample[] = [
  {
    id: "copy-element",
    title: "Copy from Element",
    description: [
      { text: "Use " },
      { text: "data-clipboard-target", code: true },
      { text: " to copy text from a specific element." },
    ],
    source: { kind: "text", value: "Click the button to copy this promotional text.", emphasis: true },
    action: "copy",
    buttonLabel: "Copy Text",
    buttonTone: "primary",
  },
  {
    id: "cut-textarea",
    title: "Cut from Textarea",
    description: [
      { text: "Use " },
      { text: "data-clipboard-action", code: true },
      { text: " with " },
      { text: "cut", code: true },
      { text: " to remove and copy content." },
    ],
    source: { kind: "textarea", value: "This content will be cut and removed from this textarea." },
    action: "cut",
    buttonLabel: "Cut Content",
    buttonTone: "primary",
  },
  {
    id: "copy-email",
    title: "Copy Email Address",
    description: [{ text: "Click the button to copy this contact email:" }],
    source: { kind: "text", value: "support@example.com", emphasis: true },
    action: "copy",
    buttonLabel: "Copy Email",
    buttonTone: "primary",
  },
  {
    id: "cut-input",
    title: "Cut Input Value",
    description: [{ text: "This cuts the value from a single-line input field." }],
    source: { kind: "input", value: "Temporary token: 8GDF-393K-L99Z" },
    action: "cut",
    buttonLabel: "Cut Token",
    buttonTone: "danger",
  },
  {
    id: "copy-snippet",
    title: "Copy Code Snippet",
    description: [{ text: "Copy this snippet by clicking the button:" }],
    source: { kind: "code", value: "npm install clipboard --save" },
    action: "copy",
    buttonLabel: "Copy Command",
    buttonTone: "success",
  },
  {
    id: "copy-link",
    title: "Copy from Input Group",
    description: [{ text: "Click the copy icon to copy the link here:" }],
    source: { kind: "input-group", value: "https://example.com/invite?ref=12345" },
    action: "copy",
    buttonLabel: "Copy link",
    buttonTone: "secondary",
  },
  {
    id: "copy-username",
    title: "Copy Username",
    description: [{ text: "Copy a predefined username from a span element." }],
    source: { kind: "text", value: "john_doe_92", emphasis: true },
    action: "copy",
    buttonLabel: "Copy Username",
    buttonTone: "primary",
  },
  {
    id: "copy-discount",
    title: "Copy Discount Code",
    description: [{ text: "Copy a promotional discount code for checkout." }],
    source: { kind: "input-group", value: "SAVE20NOW" },
    action: "copy",
    buttonLabel: "Copy code",
    buttonTone: "warning",
  },
  {
    id: "copy-html",
    title: "Copy HTML Template",
    description: [{ text: "Copy a block of HTML code from a <pre> tag." }],
    source: {
      kind: "code",
      value: '<button class="btn bg-primary text-white hover:bg-primary-hover">Click Me</button>',
    },
    action: "copy",
    buttonLabel: "Copy HTML",
    buttonTone: "info",
  },
];
