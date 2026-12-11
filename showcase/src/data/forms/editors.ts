export const QUILL_INTRO = "Quill is a modern WYSIWYG editor built for compatibility and extensibility";

export const EDITOR_CARDS = {
  snow: { title: "Snow Editor", description: "Snow is a clean, flat toolbar theme." },
  bubble: { title: "Bubble Editor", description: "Bubble is a simple tooltip based theme." },
} as const;

/** Conteúdo de exemplo (HTML estático e confiável) carregado nos dois editores. */
export const EDITOR_SAMPLE_HTML = `
<h3>A powerful and responsive admin dashboard template built on Tailwind.</h3>
<p><br></p>
<ul>
  <li>Fully responsive layout with a sleek and modern design.</li>
  <li>Multiple pre-built pages such as login, registration, dashboard, charts, tables, and more.</li>
  <li>Includes various components like modals, alerts, navigation menus, etc.</li>
  <li>Easy to customize and extend to suit your project’s needs.</li>
  <li>Built with TailwindCSS 4x, ensuring compatibility with a wide range of devices.</li>
</ul>
<p><br></p>
<p>MyAdmin Admin is the perfect choice for your next admin project. Get started today and create a stunning interface for your application.</p>
`;

export type EditorCommand =
  | "bold"
  | "italic"
  | "underline"
  | "strikeThrough"
  | "foreColor"
  | "hiliteColor"
  | "superscript"
  | "subscript"
  | "formatBlock"
  | "insertOrderedList"
  | "insertUnorderedList"
  | "outdent"
  | "indent"
  | "justifyLeft"
  | "createLink"
  | "insertImage"
  | "insertHTML"
  | "fontName"
  | "removeFormat";

export type ToolbarButton = {
  kind: "button";
  id: string;
  label: string;
  icon: string;
  command: EditorCommand;
  /** Valor fixo do comando (ex.: `<blockquote>`). */
  value?: string;
  /** Pergunta ao usuário o valor (links, imagens, vídeos). */
  prompt?: string;
  /** Cor escolhida via seletor nativo. */
  colorInput?: boolean;
};

export type ToolbarSelectOption = { label: string; value: string };

export type ToolbarSelect = {
  kind: "select";
  id: string;
  label: string;
  command: EditorCommand;
  options: readonly ToolbarSelectOption[];
};

export type ToolbarItem = ToolbarButton | ToolbarSelect;
export type ToolbarGroup = readonly ToolbarItem[];

const button = (
  id: string,
  label: string,
  icon: string,
  command: EditorCommand,
  extra: Partial<ToolbarButton> = {},
): ToolbarButton => ({ kind: "button", id, label, icon, command, ...extra });

export const FONT_OPTIONS: readonly ToolbarSelectOption[] = [
  { label: "Sans Serif", value: "sans-serif" },
  { label: "Serif", value: "serif" },
  { label: "Monospace", value: "monospace" },
];

export const HEADER_OPTIONS: readonly ToolbarSelectOption[] = [
  { label: "Normal", value: "<p>" },
  { label: "Heading 1", value: "<h1>" },
  { label: "Heading 2", value: "<h2>" },
  { label: "Heading 3", value: "<h3>" },
];

/** Barra do tema "snow", na ordem do Quill. */
export const SNOW_TOOLBAR: readonly ToolbarGroup[] = [
  [{ kind: "select", id: "font", label: "Font", command: "fontName", options: FONT_OPTIONS }],
  [
    button("bold", "Bold", "tabler:bold", "bold"),
    button("italic", "Italic", "tabler:italic", "italic"),
    button("underline", "Underline", "tabler:underline", "underline"),
    button("strike", "Strikethrough", "tabler:strikethrough", "strikeThrough"),
  ],
  [
    button("color", "Text color", "tabler:palette", "foreColor", { colorInput: true }),
    button("background", "Highlight color", "tabler:highlight", "hiliteColor", { colorInput: true }),
  ],
  [
    button("sup", "Superscript", "tabler:superscript", "superscript"),
    button("sub", "Subscript", "tabler:subscript", "subscript"),
  ],
  [{ kind: "select", id: "header", label: "Text style", command: "formatBlock", options: HEADER_OPTIONS }],
  [
    button("quote", "Blockquote", "tabler:blockquote", "formatBlock", { value: "<blockquote>" }),
    button("code", "Code block", "tabler:code", "formatBlock", { value: "<pre>" }),
  ],
  [
    button("ol", "Numbered list", "tabler:list-numbers", "insertOrderedList"),
    button("ul", "Bulleted list", "tabler:list", "insertUnorderedList"),
    button("outdent", "Decrease indent", "tabler:indent-decrease", "outdent"),
    button("indent", "Increase indent", "tabler:indent-increase", "indent"),
  ],
  [button("align", "Align left", "tabler:align-left", "justifyLeft")],
  [
    button("link", "Insert link", "tabler:link", "createLink", { prompt: "Link URL" }),
    button("image", "Insert image", "tabler:photo", "insertImage", { prompt: "Image URL" }),
    button("video", "Insert video", "tabler:video", "insertHTML", { prompt: "Video URL" }),
  ],
  [button("clean", "Clear formatting", "tabler:trash", "removeFormat")],
];

/** Barra flutuante do tema "bubble". */
export const BUBBLE_TOOLBAR: readonly ToolbarButton[] = [
  button("bold", "Bold", "tabler:bold", "bold"),
  button("italic", "Italic", "tabler:italic", "italic"),
  button("link", "Insert link", "tabler:link", "createLink", { prompt: "Link URL" }),
  button("h1", "Heading 1", "tabler:h-1", "formatBlock", { value: "<h1>" }),
  button("h2", "Heading 2", "tabler:h-2", "formatBlock", { value: "<h2>" }),
  button("quote", "Blockquote", "tabler:blockquote", "formatBlock", { value: "<blockquote>" }),
];

export const LINK_PROTOCOL = "https://";
