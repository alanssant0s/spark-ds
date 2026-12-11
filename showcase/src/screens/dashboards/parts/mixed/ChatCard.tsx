import { useState } from "react";
import { Avatar, Button, Card, TextField } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { CHAT_MESSAGES, type ChatMessage } from "@/data/dashboards/widgetsMixed";

const NEW_MESSAGE_TIME = "now";

function Bubble({ message }: { message: ChatMessage }) {
  const mine = message.side === "me";
  return (
    <div className={cn("flex items-start gap-2.5", mine && "justify-end")}>
      {mine ? null : <Avatar name={message.author} size="sm" className="shrink-0" />}
      <div className={mine ? "text-end" : undefined}>
        <p
          className={cn(
            "inline-block rounded-ds-sm px-5 py-2.5 text-start font-ds-text text-ds-caption font-medium text-ds-ink",
            mine ? "bg-ds-info/15" : "bg-ds-warning/15",
          )}
        >
          {message.text}
        </p>
        <p className={cn("mt-1 flex items-center gap-1 font-ds-text text-ds-fine-print text-ds-ink-muted-48", mine && "justify-end")}>
          <Icon name="tabler:clock" />
          {message.time}
        </p>
      </div>
      {mine ? <Avatar name={message.author} size="sm" className="shrink-0" /> : null}
    </div>
  );
}

/** "Chat": conversa de exemplo com envio local de novas mensagens. */
export function ChatCard() {
  const [messages, setMessages] = useState(CHAT_MESSAGES);
  const [draft, setDraft] = useState("");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: `local-${current.length}`, side: "me", author: "Miguel Alves", text, time: NEW_MESSAGE_TIME }]);
    setDraft("");
  };

  return (
    <Card className="h-full" title="Chat" flush>
      <div className="max-h-90 space-y-5 overflow-y-auto p-5">
        {messages.map((message) => (
          <Bubble key={message.id} message={message} />
        ))}
      </div>
      <form
        className="mt-auto flex gap-2 border-t border-dashed border-ds-hairline px-6 py-4"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
      >
        <TextField
          aria-label="Message"
          placeholder="Enter message..."
          leading={<Icon name="tabler:message" className="size-4" />}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="flex-1"
        />
        <Button type="submit" aria-label="Send message">
          <Icon name="tabler:send-2" />
        </Button>
      </form>
    </Card>
  );
}
