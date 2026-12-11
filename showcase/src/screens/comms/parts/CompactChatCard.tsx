import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, Card, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import type { ChatMessage } from "@/data/comms/chat";
import { MessageBubble } from "./MessageBubble";

export type CompactChatCardProps = {
  title: string;
  contactName: string;
  initialMessages: readonly ChatMessage[];
};

function nowLabel(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }).toLowerCase();
}

/** Card de chat enxuto (lista rolável + campo de envio); mensagens enviadas são anexadas localmente. */
export function CompactChatCard({ title, contactName, initialMessages }: CompactChatCardProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([...initialMessages]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = endRef.current?.parentElement;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages]);

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { sender: "me", text, time: nowLabel() }]);
    setDraft("");
  };

  return (
    <Card
      title={title}
      bodyClassName="h-95 overflow-y-auto py-0"
      footer={
        <form onSubmit={handleSend} className="flex gap-2.5">
          <TextField
            size="sm"
            className="grow"
            placeholder="Enter message..."
            aria-label="Message"
            leading={<Icon name="tabler:message" className="size-4" />}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="submit" size="sm" aria-label="Send message" disabled={!draft.trim()}>
            <Icon name="tabler:send-2" className="size-4" />
          </Button>
        </form>
      }
    >
      {messages.map((message, index) => (
        <MessageBubble key={`${index}-${message.time}`} message={message} contactName={contactName} compact />
      ))}
      <div ref={endRef} />
    </Card>
  );
}
