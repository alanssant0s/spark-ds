import { useEffect, useRef, useState, type FormEvent } from "react";
import { Card, TextArea } from "@ds";
import { Icon } from "@/components/Icon";
import { AI_COMPOSER_TOOLS, AI_FALLBACK_REPLIES, AI_SUGGESTIONS } from "@/data/comms/proAi";
import { CURRENT_USER_NAME } from "@/data/comms/people";
import { AiSidebar } from "./proai/AiSidebar";
import { IconTipButton } from "./parts/IconTipButton";
import { PaneToggle, ResponsivePane } from "./parts/ResponsivePane";
import { ToneButton } from "./parts/ToneButton";

type AiMessage = { id: number; role: "user" | "assistant"; text: string };

/** Atraso fixo da resposta do assistente (simula o "pensando"). */
const REPLY_DELAY_MS = 600;

function AssistantMark({ size }: { size: "sm" | "md" }) {
  return (
    <span className={["inline-flex shrink-0 items-center justify-center rounded-ds-full bg-ds-surface-black text-ds-on-primary", size === "md" ? "size-8" : "size-7"].join(" ")}>
      <Icon name="tabler:sparkles" className="size-4" />
    </span>
  );
}

export default function ProAiScreen() {
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("chat");
  const [thinking, setThinking] = useState(false);
  const fallbackIndex = useRef(0);
  const nextId = useRef(0);
  const timer = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, thinking]);

  const append = (role: AiMessage["role"], text: string) => {
    const id = nextId.current;
    nextId.current += 1;
    setMessages((current) => [...current, { id, role, text }]);
  };

  const ask = (text: string, cannedReply?: string) => {
    append("user", text);
    setThinking(true);
    const reply = cannedReply ?? AI_FALLBACK_REPLIES[fallbackIndex.current++ % AI_FALLBACK_REPLIES.length];
    timer.current = window.setTimeout(() => {
      append("assistant", reply);
      setThinking(false);
    }, REPLY_DELAY_MS);
  };

  const send = (event?: FormEvent) => {
    event?.preventDefault();
    const text = draft.trim();
    if (!text || thinking) return;
    setDraft("");
    const matched = AI_SUGGESTIONS.find((suggestion) => suggestion.prompt === text);
    ask(text, matched?.reply);
  };

  return (
    <div className="gap-1.5 lg:flex lg:h-[calc(100vh-190px)]">
      <ResponsivePane title="Pro AI" open={navOpen} onClose={() => setNavOpen(false)} className="lg:h-full lg:w-70 lg:shrink-0">
        <AiSidebar
          activeId={activeNav}
          onSelect={(id) => {
            setActiveNav(id);
            setNavOpen(false);
          }}
        />
      </ResponsivePane>

      <Card className="h-[calc(100vh-190px)] w-full" flush bodyClassName="flex min-h-0 flex-col">
        <div className="flex items-center gap-2 px-5 pt-5 lg:hidden">
          <PaneToggle label="Open menu" onClick={() => setNavOpen(true)} />
        </div>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto p-5">
          {messages.length === 0 ? (
            <div className="mx-auto mt-5 w-full lg:w-3/5">
              <div className="mx-auto flex justify-center">
                <AssistantMark size="md" />
              </div>
              <h3 className="mb-9 mt-3 text-center text-2xl">{`How can I help, ${CURRENT_USER_NAME} \u{1F44B}?`}</h3>
              <div className="grid grid-cols-1 gap-3 py-9 md:grid-cols-3">
                {AI_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion.id}
                    type="button"
                    onClick={() => ask(suggestion.prompt, suggestion.reply)}
                    className="h-full cursor-pointer rounded-ds-xs border border-dashed border-ds-hairline bg-ds-canvas-parchment/15 p-5 [box-shadow:var(--shadow-ds-product)] text-left transition-colors hover:border-ds-primary"
                  >
                    <span className="mb-3 flex size-11 items-center justify-center rounded-ds-full bg-ds-canvas-parchment">
                      <Icon name={suggestion.icon} className="size-5" />
                    </span>
                    <span className="block text-ds-ink-muted-48">{suggestion.prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-5" aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={["flex items-start gap-2.5", message.role === "user" ? "justify-end" : ""].join(" ")}>
                  {message.role === "assistant" ? <AssistantMark size="sm" /> : null}
                  <div
                    className={[
                      "max-w-[80%] rounded-ds-xs px-5 py-2.5",
                      message.role === "user" ? "bg-ds-info/15" : "bg-ds-canvas-parchment",
                    ].join(" ")}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {thinking ? (
                <div className="flex items-center gap-2.5 text-ds-ink-muted-48">
                  <AssistantMark size="sm" /> Thinking...
                </div>
              ) : null}
            </div>
          )}
        </div>

        <form onSubmit={send} className="mt-auto p-5 lg:px-12 lg:pb-12">
          <TextArea
            aria-label="Enter message"
            rows={3}
            placeholder="Enter message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) send(event);
            }}
          />
          <div className="mt-3 flex items-center justify-between gap-1.5">
            <div className="flex gap-1.5">
              {AI_COMPOSER_TOOLS.map((tool) => (
                <IconTipButton key={tool.id} icon={tool.icon} label={tool.label} />
              ))}
            </div>
            <ToneButton type="submit" tone="primary" size="sm" disabled={!draft.trim() || thinking}>
              Send
            </ToneButton>
          </div>
        </form>
      </Card>
    </div>
  );
}
