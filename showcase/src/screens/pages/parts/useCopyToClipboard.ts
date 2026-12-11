import { useCallback, useEffect, useRef, useState } from "react";

/** Quanto tempo o aviso "copiado" permanece visível. */
const COPIED_RESET_MS = 1500;

export type CopyToClipboard = {
  /** Último texto copiado (ou `null` após o aviso expirar). */
  copied: string | null;
  copy: (text: string) => Promise<void>;
};

/** Copia texto para a área de transferência e expõe o último valor copiado por um instante. */
export function useCopyToClipboard(): CopyToClipboard {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Sem permissão/contexto seguro: usa o fallback com seleção temporária.
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), COPIED_RESET_MS);
  }, []);

  return { copied, copy };
}
