import { useRef } from "react";
import { Icon } from "@/components/Icon";

type EditorCommand = { id: string; icon: string; label: string; command: string; value?: string };

const TEXT_COMMANDS: EditorCommand[] = [
  { id: "bold", icon: "tabler:bold", label: "Bold", command: "bold" },
  { id: "italic", icon: "tabler:italic", label: "Italic", command: "italic" },
  { id: "underline", icon: "tabler:underline", label: "Underline", command: "underline" },
  { id: "strike", icon: "tabler:strikethrough", label: "Strikethrough", command: "strikeThrough" },
];

const BLOCK_COMMANDS: EditorCommand[] = [
  { id: "quote", icon: "tabler:quote", label: "Blockquote", command: "formatBlock", value: "blockquote" },
  { id: "code", icon: "tabler:code", label: "Code block", command: "formatBlock", value: "pre" },
];

const LIST_COMMANDS: EditorCommand[] = [
  { id: "ol", icon: "tabler:list-numbers", label: "Ordered list", command: "insertOrderedList" },
  { id: "ul", icon: "tabler:list", label: "Bullet list", command: "insertUnorderedList" },
];

const BLOCK_FORMATS = [
  { value: "p", label: "Normal" },
  { value: "h1", label: "Heading 1" },
  { value: "h2", label: "Heading 2" },
  { value: "h3", label: "Heading 3" },
];

export type RichTextEditorProps = {
  /** HTML confiável inicial do corpo (constante do repositório, nunca entrada do usuário). */
  initialHtml: string;
  label: string;
  /** Altura mínima da área editável (classe Tailwind). */
  surfaceMinHeightClass?: string;
};

/**
 * Editor simples baseado em `contenteditable` com barra de ferramentas
 * (o tema usa Quill). Os botões usam `document.execCommand`.
 */
export function RichTextEditor({ initialHtml, label, surfaceMinHeightClass = "min-h-40" }: RichTextEditorProps) {
  const surfaceRef = useRef<HTMLDivElement | null>(null);

  const run = (command: string, value?: string) => {
    surfaceRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const insertLink = () => {
    const url = window.prompt("Link URL", "https://");
    if (url) run("createLink", url);
  };

  const toolButton = (item: EditorCommand) => (
    <button
      key={item.id}
      type="button"
      aria-label={item.label}
      title={item.label}
      // mouseDown preventDefault preserva a seleção no editor ao clicar no botão.
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => run(item.command, item.value)}
      className="inline-flex size-6.5 cursor-pointer items-center justify-center rounded-ds-xs text-ds-ink-muted-80 hover:bg-ds-canvas-parchment hover:text-ds-primary"
    >
      <Icon name={item.icon} className="size-4" />
    </button>
  );

  const group = (items: EditorCommand[]) => (
    <span className="inline-flex items-center rounded-ds-xs border border-ds-hairline p-0.5">{items.map(toolButton)}</span>
  );

  return (
    <div>
      <div role="toolbar" aria-label={`${label} formatting`} className="flex flex-wrap items-center gap-2 border-b border-ds-hairline px-2.5 py-1.5">
        <select
          aria-label="Text style"
          defaultValue="p"
          onChange={(event) => run("formatBlock", event.target.value)}
          className="h-7 cursor-pointer rounded-ds-xs border border-ds-hairline bg-ds-canvas px-2 text-ds-fine-print text-ds-ink"
        >
          {BLOCK_FORMATS.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label}
            </option>
          ))}
        </select>
        {group(TEXT_COMMANDS)}
        {group(BLOCK_COMMANDS)}
        {group(LIST_COMMANDS)}
        <span className="inline-flex items-center rounded-ds-xs border border-ds-hairline p-0.5">
          <button
            type="button"
            aria-label="Insert link"
            title="Insert link"
            onMouseDown={(event) => event.preventDefault()}
            onClick={insertLink}
            className="inline-flex size-6.5 cursor-pointer items-center justify-center rounded-ds-xs text-ds-ink-muted-80 hover:bg-ds-canvas-parchment hover:text-ds-primary"
          >
            <Icon name="tabler:link" className="size-4" />
          </button>
        </span>
      </div>
      <div
        ref={surfaceRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        dangerouslySetInnerHTML={{ __html: initialHtml }}
        className={`${surfaceMinHeightClass} px-3.75 py-3 text-xs text-ds-ink outline-none [&_blockquote]:border-s-4 [&_blockquote]:border-ds-hairline [&_blockquote]:ps-3 [&_h1]:text-ds-display-md [&_h2]:text-ds-body-strong [&_h3]:text-[15.21px] [&_h3]:font-medium [&_li]:ms-0 [&_li]:leading-6.5 [&_ol]:list-decimal [&_ol]:ps-9.75 [&_p]:mb-0 [&_p]:leading-6.5 [&_pre]:rounded-ds-xs [&_pre]:bg-ds-canvas-parchment [&_pre]:p-2 [&_ul]:list-disc [&_ul]:ps-9.75`}
      />
    </div>
  );
}
