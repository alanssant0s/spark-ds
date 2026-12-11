import { Icon } from "@/components/Icon";
import type { ChatMessage } from "@/data/comms/chat";
import { CURRENT_USER_NAME } from "@/data/comms/people";
import { UserAvatar } from "./UserAvatar";

export type MessageBubbleProps = {
  message: ChatMessage;
  contactName: string;
  /** Tom do avatar do contato (quando o tema usa iniciais coloridas). */
  contactTone?: Parameters<typeof UserAvatar>[0]["tone"];
  /** `compact` = versão do painel de ticket (texto em negrito, padding menor). */
  compact?: boolean;
};

/** Balão de mensagem com avatar e horário; mensagens próprias ficam à direita. */
export function MessageBubble({ message, contactName, contactTone, compact = false }: MessageBubbleProps) {
  const mine = message.sender === "me";
  return (
    <div className={["my-5 flex items-start gap-2.5", mine ? "justify-end" : ""].join(" ")}>
      {mine ? null : <UserAvatar name={contactName} tone={contactTone} size="md" />}
      <div className="min-w-0">
        <div
          className={[
            "rounded-ds-xs",
            "bg-ds-warning/15",
            compact ? "px-5 py-2.5 font-medium" : "px-6 py-3",
          ].join(" ")}
        >
          {message.text}
        </div>
        <div
          className={[
            "mt-1.5 flex items-center gap-1 text-ds-fine-print leading-none text-ds-ink-muted-48",
            mine ? "justify-end" : "",
          ].join(" ")}
        >
          <Icon name="tabler:clock" className="size-3" />
          {message.time}
        </div>
      </div>
      {mine ? <UserAvatar name={CURRENT_USER_NAME} size="md" /> : null}
    </div>
  );
}
