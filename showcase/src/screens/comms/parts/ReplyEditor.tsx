import { useState } from "react";
import { Icon } from "@/components/Icon";
import { IconTipButton } from "./IconTipButton";
import { ToneButton } from "./ToneButton";

type EditorTool = { icon: string; label: string };

const REPLY_TOOLS: EditorTool[] = [
  { icon: "tabler:bold", label: "Bold" },
  { icon: "tabler:italic", label: "Italic" },
  { icon: "tabler:paperclip", label: "Attach files" },
  { icon: "tabler:link", label: "Insert link" },
  { icon: "tabler:photo-up", label: "Insert photo" },
];

export type ReplyEditorProps = { onClose: () => void };

/** Caixa de resposta rápida do detalhe de e-mail (textarea + barra de ferramentas). */
export function ReplyEditor({ onClose }: ReplyEditorProps) {
  const [text, setText] = useState("");
  const finish = () => {
    setText("");
    onClose();
  };
  return (
    <div className="mb-4 overflow-hidden rounded-ds-md border border-ds-hairline bg-ds-canvas">
      <textarea
        aria-label="Reply message"
        rows={4}
        placeholder="Enter message"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="block w-full resize-none border-0 bg-transparent p-4 font-ds-text text-ds-body text-ds-ink outline-none placeholder:text-ds-ink-muted-48"
      />
      <div className="border-t border-ds-hairline bg-ds-canvas-parchment/60 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {REPLY_TOOLS.map((tool) => (
            <IconTipButton key={tool.label} icon={tool.icon} label={tool.label} look="soft" />
          ))}
          <ToneButton tone="dark" look="light" size="sm" className="ms-auto" onClick={finish}>
            <Icon name="tabler:x" className="size-3" /> Cancel
          </ToneButton>
          <ToneButton tone="success" size="sm" onClick={finish}>
            <Icon name="tabler:send-2" className="size-3" /> Send
          </ToneButton>
        </div>
      </div>
    </div>
  );
}
