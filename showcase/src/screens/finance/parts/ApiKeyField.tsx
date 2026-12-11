import { useEffect, useState } from "react";
import { IconButton } from "@ds";
import { Icon } from "@/components/Icon";

const COPIED_FEEDBACK_MS = 1500;

export type ApiKeyFieldProps = {
  /** Nome do cliente, para os `aria-label`. */
  name: string;
  value: string;
};

/** Chave de API somente leitura com revelar/ocultar e copiar para a área de transferência. */
export function ApiKeyField({ name, value }: ApiKeyFieldProps) {
  const [revealed, setRevealed] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <input
        readOnly
        type={revealed ? "text" : "password"}
        value={value}
        aria-label={`API key for ${name}`}
        className="h-8 w-40 min-w-0 rounded-ds-sm border border-ds-hairline bg-ds-canvas px-2 font-ds-text text-ds-caption text-ds-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
      />
      <IconButton label={revealed ? `Hide key for ${name}` : `Reveal key for ${name}`} onClick={() => setRevealed((current) => !current)}>
        <Icon name={revealed ? "tabler:eye-off" : "tabler:eye"} className="size-4" />
      </IconButton>
      <IconButton label={copied ? `Copied key for ${name}` : `Copy key for ${name}`} onClick={copy}>
        <Icon name={copied ? "tabler:check" : "tabler:copy"} className={copied ? "size-4 text-ds-success" : "size-4"} />
      </IconButton>
    </div>
  );
}
