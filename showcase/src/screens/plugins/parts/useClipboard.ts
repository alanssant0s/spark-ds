import { useCallback, useEffect, useRef, useState } from "react";

const FEEDBACK_MS = 1600;

/** Cópia via `execCommand` para contextos sem `navigator.clipboard` (http, iframe). */
function legacyCopy(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(field);
  }
}

export async function writeToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // permissão negada: cai no fallback
    }
  }
  return legacyCopy(text);
}

type ClipboardFeedback = "idle" | "done" | "failed";

/** Copia texto e expõe um estado temporário (`done`/`failed`) para o feedback do botão. */
export function useClipboard() {
  const [feedback, setFeedback] = useState<ClipboardFeedback>("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string): Promise<boolean> => {
    const ok = await writeToClipboard(text);
    setFeedback(ok ? "done" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback("idle"), FEEDBACK_MS);
    return ok;
  }, []);

  return { feedback, copy };
}
