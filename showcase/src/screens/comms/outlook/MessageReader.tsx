import { useState, type FormEvent } from "react";
import { TextArea } from "@ds";
import { Icon } from "@/components/Icon";
import type { OutlookBlock, OutlookMessage } from "@/data/comms/outlook";
import { IconTipButton } from "../parts/IconTipButton";
import { ToneButton } from "../parts/ToneButton";

/** Quantidade de linhas iniciais da assinatura (saudação + nome) em negrito. */
const SIGNATURE_STRONG_LINES = 2;

function Block({ block }: { block: OutlookBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="mb-4">{block.text}</p>;
    case "list":
      return (
        <ul className="mb-4 ms-8 list-disc">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "signature":
      return (
        <p className="mb-5 italic">
          {block.lines.map((line, index) => (
            <span key={line} className={index < SIGNATURE_STRONG_LINES ? "font-semibold" : ""}>
              {line}
              {index < block.lines.length - 1 ? <br /> : null}
            </span>
          ))}
        </p>
      );
  }
}

export type MessageReaderProps = {
  message: OutlookMessage;
  important: boolean;
  read: boolean;
  onToggleImportant: () => void;
  onToggleRead: () => void;
  onTrash: () => void;
};

/** Painel de leitura: cabeçalho com ações, corpo da mensagem e formulário de resposta. */
export function MessageReader({ message, important, read, onToggleImportant, onToggleRead, onTrash }: MessageReaderProps) {
  const [reply, setReply] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!reply.trim()) return;
    setSent(true);
    setReply("");
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-2 md:mb-0">
        <div>
          <div className="mb-2.5 text-ds-ink-muted-48">
            <Icon name="tabler:clock" /> {message.fullDate}
          </div>
          <h2 className="mb-5 text-lg">{message.subject}</h2>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="inline-flex h-7.75 cursor-pointer items-center gap-1 rounded-ds-sm border border-ds-hairline px-3 text-xs font-medium text-ds-ink hover:border-ds-ink-muted-48"
            title="Plug this message"
          >
            <Icon name="tabler:plug" /> Plug it
          </button>
          <IconTipButton icon={read ? "tabler:eye" : "tabler:eye-off"} label="Mark as read" active={read} onClick={onToggleRead} />
          <IconTipButton icon="tabler:alert-circle" label="Mark as important" active={important} onClick={onToggleImportant} className={important ? "text-ds-danger!" : ""} />
          <IconTipButton icon="tabler:trash" label="Move to trash" onClick={onTrash} />
        </div>
      </div>

      {message.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}

      <form onSubmit={submit} className="my-5">
        <div className="mb-5">
          <TextArea aria-label="Reply" rows={4} placeholder="Enter your reply..." value={reply} onChange={(event) => setReply(event.target.value)} />
        </div>
        <div className="flex items-center justify-end gap-3">
          {sent ? (
            <span role="status" className="text-ds-caption text-ds-success">
              Reply sent (demo only).
            </span>
          ) : null}
          <ToneButton type="submit" tone="secondary">
            Submit
            <Icon name="tabler:send-2" />
          </ToneButton>
        </div>
      </form>
    </div>
  );
}
