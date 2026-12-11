import { useEffect, useRef, useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import {
  BUBBLE_TOOLBAR,
  EDITOR_SAMPLE_HTML,
  SNOW_TOOLBAR,
  type ToolbarButton,
  type ToolbarSelect,
} from "@/data/forms/editors";
import { EditorToolbar } from "./EditorToolbar";
import { useEditorCommands } from "./useEditorCommands";

export type EditorTheme = "snow" | "bubble";

const CONTENT_CLASS = cn(
  "min-h-75 px-3 py-3 font-ds-text text-ds-caption text-ds-ink outline-none",
  "[&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-medium",
  "[&_ul]:list-disc [&_ul]:ps-10 [&_ol]:list-decimal [&_ol]:ps-10 [&_li]:py-px",
  "[&_blockquote]:my-1 [&_blockquote]:border-s-4 [&_blockquote]:border-solid [&_blockquote]:border-ds-hairline [&_blockquote]:ps-4",
  "[&_pre]:my-1 [&_pre]:rounded-ds-xs [&_pre]:bg-ds-surface-tile-1 [&_pre]:px-3 [&_pre]:py-2 [&_pre]:font-mono [&_pre]:text-ds-on-primary",
  "[&_a]:text-ds-primary [&_a]:underline [&_img]:max-w-full",
);

type BubbleState = { top: number; left: number } | null;

/** Barra flutuante que aparece sobre o texto selecionado (tema "bubble"). */
function BubbleToolbar({ position, onButton }: { position: NonNullable<BubbleState>; onButton: (item: ToolbarButton) => void }) {
  return (
    <div
      role="toolbar"
      aria-label="Selection formatting"
      style={{ top: position.top, left: position.left }}
      className="absolute z-10 flex -translate-x-1/2 -translate-y-full items-center gap-0.5 rounded-ds-xs bg-ds-surface-tile-1 px-1 py-1 shadow-ds-product"
    >
      {BUBBLE_TOOLBAR.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-label={item.label}
          title={item.label}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onButton(item)}
          className="flex size-6.5 cursor-pointer items-center justify-center rounded-ds-xs text-ds-on-primary hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon name={item.icon} className="size-4" />
        </button>
      ))}
    </div>
  );
}

/** Editor WYSIWYG sem dependências (`contenteditable` + `execCommand`) nos temas snow e bubble. */
export function RichTextEditor({ theme, label }: { theme: EditorTheme; label: string }) {
  const editorRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<BubbleState>(null);
  const { run, runButton } = useEditorCommands(editorRef);

  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = EDITOR_SAMPLE_HTML;
  }, []);

  useEffect(() => {
    if (theme !== "bubble") return;
    const update = () => {
      const selection = window.getSelection();
      const editor = editorRef.current;
      const frame = frameRef.current;
      if (!selection || !editor || !frame || selection.isCollapsed || selection.rangeCount === 0) {
        setBubble(null);
        return;
      }
      const range = selection.getRangeAt(0);
      if (!editor.contains(range.commonAncestorContainer)) return setBubble(null);
      const rect = range.getBoundingClientRect();
      const base = frame.getBoundingClientRect();
      setBubble({ top: rect.top - base.top - 6, left: rect.left - base.left + rect.width / 2 });
    };
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, [theme]);

  const onSelect = (item: ToolbarSelect, value: string) => run(item.command, value);

  return (
    <div ref={frameRef} className="relative rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas">
      {theme === "snow" ? (
        <EditorToolbar groups={SNOW_TOOLBAR} onButton={runButton} onSelect={onSelect} />
      ) : null}
      <div
        ref={editorRef}
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        contentEditable
        suppressContentEditableWarning
        className={CONTENT_CLASS}
      />
      {theme === "bubble" && bubble ? <BubbleToolbar position={bubble} onButton={runButton} /> : null}
    </div>
  );
}
