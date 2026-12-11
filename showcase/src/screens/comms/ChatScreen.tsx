import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button, Card, DropdownMenu, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { CHAT_AUTO_REPLIES, CHAT_CONVERSATIONS, type ChatConversation, type ChatMessage } from "@/data/comms/chat";
import { MessageBubble } from "./parts/MessageBubble";
import { IconTipButton } from "./parts/IconTipButton";
import { PaneToggle, ResponsivePane } from "./parts/ResponsivePane";
import { CallModal, NewChatModal, type CallKind } from "./chat/ChatModals";
import { ConversationList } from "./chat/ConversationList";

/** Atraso fixo da resposta automática (o tema sorteia 1–3 s). */
const AUTO_REPLY_DELAY_MS = 1200;

function nowLabel(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }).toLowerCase();
}

export default function ChatScreen() {
  const [conversations, setConversations] = useState<ChatConversation[]>(CHAT_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string>(CHAT_CONVERSATIONS[0].id);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [paneOpen, setPaneOpen] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [call, setCall] = useState<CallKind | null>(null);
  const replyIndex = useRef(0);
  const replyTimers = useRef<number[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const active = conversations.find((conversation) => conversation.id === activeId) ?? conversations[0];

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? conversations.filter((conversation) => conversation.contactName.toLowerCase().includes(needle)) : conversations;
  }, [conversations, query]);

  /** O tema abre a conversa no topo e só desce quando chega uma mensagem nova. */
  const lastSeenCount = useRef<{ id: string; count: number }>({ id: activeId, count: active.messages.length });
  useEffect(() => {
    const element = scrollRef.current;
    const previous = lastSeenCount.current;
    const appended = previous.id === activeId && active.messages.length > previous.count;
    lastSeenCount.current = { id: activeId, count: active.messages.length };
    if (element) element.scrollTop = appended ? element.scrollHeight : 0;
  }, [active.messages.length, activeId]);

  useEffect(
    () => () => {
      replyTimers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const appendMessage = useCallback((conversationId: string, message: ChatMessage) => {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, messages: [...conversation.messages, message] } : conversation,
      ),
    );
  }, []);

  const handleSend = (event?: FormEvent) => {
    event?.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const conversationId = active.id;
    appendMessage(conversationId, { sender: "me", text, time: nowLabel() });
    setDraft("");
    const reply = CHAT_AUTO_REPLIES[replyIndex.current % CHAT_AUTO_REPLIES.length];
    replyIndex.current += 1;
    const timer = window.setTimeout(() => appendMessage(conversationId, { sender: "contact", text: reply, time: nowLabel() }), AUTO_REPLY_DELAY_MS);
    replyTimers.current.push(timer);
  };

  const selectConversation = (id: string) => {
    setActiveId(id);
    setPaneOpen(false);
  };

  const list = (
    <ConversationList
      conversations={visible}
      activeId={active.id}
      query={query}
      onQueryChange={setQuery}
      onSelect={selectConversation}
      onNewChat={() => setNewChatOpen(true)}
    />
  );

  return (
    <div className="flex h-[calc(100vh-190px)] min-h-[32rem] gap-1.25">
      <ResponsivePane title="Chats" open={paneOpen} onClose={() => setPaneOpen(false)} className="w-80 shrink-0">
        <Card flush className="h-full rounded-e-none" bodyClassName="h-full">
          {list}
        </Card>
      </ResponsivePane>

      <Card flush className="h-full min-w-0 flex-1 lg:rounded-s-none" bodyClassName="flex min-h-0 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-dashed border-ds-hairline px-5 py-3">
          <div className="flex items-center gap-4">
            <PaneToggle onClick={() => setPaneOpen(true)} label="Toggle conversations" />
            <div>
              <h5 className="mb-1 text-base text-ds-ink">{active.contactName}</h5>
              <p className="flex items-center gap-1.5 text-sm leading-tight text-ds-ink-muted-48">
                <Icon name="tabler:circle-filled" className="text-ds-success" /> Active
              </p>
            </div>
          </div>
          <div className="flex gap-1.25">
            <IconTipButton icon="tabler:video" label="Video call" onClick={() => setCall("video")} />
            <IconTipButton icon="tabler:phone-call" label="Audio call" onClick={() => setCall("audio")} />
            <DropdownMenu
              trigger={<IconTipButton icon="tabler:dots-vertical" label="More options" />}
              items={[
                { id: "pdf", label: "Export as PDF", onSelect: () => undefined },
                { id: "csv", label: "Export as CSV", onSelect: () => undefined },
                { id: "xlsx", label: "Export as Excel", onSelect: () => undefined },
              ]}
            />
          </div>
        </header>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-5">
          {active.messages.map((message, index) => (
            <MessageBubble key={`${active.id}-${index}`} message={message} contactName={active.contactName} contactTone={active.avatarTone} />
          ))}
        </div>

        <form onSubmit={handleSend} className="flex gap-2 border-t border-dashed border-ds-hairline px-6 py-3.75">
          <TextField
            size="md"
            className="grow"
            placeholder="Enter message..."
            aria-label="Message"
            leading={<Icon name="tabler:message" className="size-4" />}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="submit" size="md" disabled={!draft.trim()}>
            Send <Icon name="tabler:send-2" className="ms-1 size-4" />
          </Button>
        </form>
      </Card>

      <NewChatModal open={newChatOpen} onClose={() => setNewChatOpen(false)} />
      <CallModal kind={call} onClose={() => setCall(null)} />
    </div>
  );
}
