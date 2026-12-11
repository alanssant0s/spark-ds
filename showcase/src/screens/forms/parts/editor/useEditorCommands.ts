import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { ToolbarButton } from "@/data/forms/editors";

/**
 * Comandos de edição sobre um elemento `contenteditable`.
 * Guarda o último trecho selecionado para reaplicá-lo depois de a seleção
 * passar por um `<select>` ou `<input type="color">` da barra.
 */
export function useEditorCommands(editorRef: RefObject<HTMLDivElement | null>) {
  const savedRange = useRef<Range | null>(null);

  useEffect(() => {
    const remember = () => {
      const selection = window.getSelection();
      const editor = editorRef.current;
      if (!selection || selection.rangeCount === 0 || !editor) return;
      const range = selection.getRangeAt(0);
      if (editor.contains(range.commonAncestorContainer)) savedRange.current = range.cloneRange();
    };
    document.addEventListener("selectionchange", remember);
    return () => document.removeEventListener("selectionchange", remember);
  }, [editorRef]);

  const restoreSelection = useCallback(() => {
    editorRef.current?.focus();
    const selection = window.getSelection();
    if (selection && savedRange.current) {
      selection.removeAllRanges();
      selection.addRange(savedRange.current);
    }
  }, [editorRef]);

  const run = useCallback(
    (command: string, value?: string) => {
      restoreSelection();
      document.execCommand("styleWithCSS", false, "true");
      document.execCommand(command, false, value);
    },
    [restoreSelection],
  );

  const runButton = useCallback(
    (item: ToolbarButton, colorValue?: string) => {
      if (item.prompt) {
        const answer = window.prompt(item.prompt, "https://");
        if (!answer) return;
        run(item.command, item.command === "insertHTML" ? videoEmbed(answer) : answer);
        return;
      }
      run(item.command, colorValue ?? item.value);
    },
    [run],
  );

  return { run, runButton };
}

/** Insere o vídeo como link (sem iframe de terceiros no exemplo). */
function videoEmbed(url: string): string {
  const safe = url.replace(/[<>"']/g, "");
  return `<a href="${safe}" target="_blank" rel="noreferrer">${safe}</a>`;
}
