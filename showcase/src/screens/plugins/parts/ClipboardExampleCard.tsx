import { useState } from "react";
import { TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import type { ClipboardExample } from "@/data/plugins/clipboard";
import { InlineCode } from "./CodeBlock";
import { ToneButton } from "./ToneButton";
import { useClipboard } from "./useClipboard";

type ClipboardExampleCardProps = { example: ClipboardExample };

/** Um dos cartões do Clipboard: origem do texto + botão que copia ou recorta. */
export function ClipboardExampleCard({ example }: ClipboardExampleCardProps) {
  const { source, action } = example;
  const [value, setValue] = useState(source.value);
  const { feedback, copy } = useClipboard();

  const run = async () => {
    const ok = await copy(value);
    if (ok && action === "cut") setValue("");
  };

  const copied = feedback === "done";
  const failed = feedback === "failed";
  const icon = copied ? "tabler:check" : action === "cut" ? "tabler:cut" : "tabler:copy";
  const label = copied ? (action === "cut" ? "Cut!" : "Copied!") : failed ? "Copy failed" : example.buttonLabel;
  const labelId = `clipboard-${example.id}-label`;

  const button = (
    <ToneButton tone={example.buttonTone} size="sm" className="mt-3 self-start" onClick={run}>
      <Icon name={icon} className="me-1" /> {label}
    </ToneButton>
  );

  return (
    <div className="flex h-full flex-col rounded-ds-sm border border-ds-hairline p-5">
      <h5 className="mb-1.5 font-ds-text text-ds-body font-medium text-ds-ink">{example.title}</h5>
      <p className="mb-2.5 text-ds-ink-muted-48" id={labelId}>
        {example.description.map((part, index) =>
          part.code ? <InlineCode key={index}>{part.text}</InlineCode> : <span key={index}>{part.text}</span>,
        )}
      </p>
      {source.kind === "text" ? (
        <p className="font-bold text-ds-primary" aria-live="polite">
          {value}
        </p>
      ) : null}
      {source.kind === "code" ? (
        <pre className="overflow-x-auto font-mono text-ds-caption text-ds-ink">
          <code>{value}</code>
        </pre>
      ) : null}
      {source.kind === "textarea" ? (
        <TextArea aria-labelledby={labelId} value={value} onChange={(event) => setValue(event.target.value)} />
      ) : null}
      {source.kind === "input" ? (
        <TextField aria-labelledby={labelId} value={value} onChange={(event) => setValue(event.target.value)} />
      ) : null}
      {source.kind === "input-group" ? (
        <div className="flex items-stretch gap-0">
          <TextField
            aria-labelledby={labelId}
            readOnly
            value={value}
            className="min-w-0 flex-1"
            controlClassName="rounded-e-none"
          />
          <ToneButton
            tone={example.buttonTone}
            iconOnly
            aria-label={example.buttonLabel}
            className="rounded-s-none"
            onClick={run}
          >
            <Icon name={copied ? "tabler:check" : "tabler:copy"} className="text-lg" />
          </ToneButton>
        </div>
      ) : (
        button
      )}
    </div>
  );
}
