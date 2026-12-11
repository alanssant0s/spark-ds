import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { OUTLOOK_INITIAL_INDEX, OUTLOOK_MESSAGES } from "@/data/comms/outlook";
import { MessageReader } from "./outlook/MessageReader";
import { PaneToggle, ResponsivePane } from "./parts/ResponsivePane";
import { TEXT_2XS_CLASS } from "./parts/typography";
import { ToneBadge } from "./parts/ToneBadge";

const READ_ID_SET: ReadonlySet<string> = new Set<string>();

function toggled(set: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export default function OutlookScreen() {
  const [messages, setMessages] = useState(OUTLOOK_MESSAGES);
  const [activeId, setActiveId] = useState(OUTLOOK_MESSAGES[OUTLOOK_INITIAL_INDEX].id);
  const [important, setImportant] = useState<ReadonlySet<string>>(READ_ID_SET);
  const [read, setRead] = useState<ReadonlySet<string>>(READ_ID_SET);
  const [listOpen, setListOpen] = useState(false);

  const active = messages.find((message) => message.id === activeId) ?? messages[0];

  const trash = (id: string) => {
    const remaining = messages.filter((message) => message.id !== id);
    setMessages(remaining);
    if (id === activeId && remaining.length > 0) setActiveId(remaining[0].id);
  };

  const list = (
    <Card flush className="h-full">
      <nav className="flex flex-col divide-y divide-ds-hairline" aria-label="Messages">
        {messages.map((message) => (
          <button
            key={message.id}
            type="button"
            aria-current={message.id === active?.id ? "true" : undefined}
            onClick={() => {
              setActiveId(message.id);
              setListOpen(false);
            }}
            className={["cursor-pointer p-5 text-left transition-colors", message.id === active?.id ? "bg-ds-canvas-parchment/70" : "hover:bg-ds-canvas-parchment/40"].join(" ")}
          >
            <span className="mb-1.25 flex items-center justify-between">
              <span className={["text-ds-caption", read.has(message.id) ? "font-medium" : "font-semibold"].join(" ")}>{message.sender}</span>
              <small className={`${TEXT_2XS_CLASS} text-ds-ink-muted-48`}>{message.shortDate}</small>
            </span>
            <span className="mb-2.5 block text-ds-fine-print text-ds-ink-muted-48">{message.preview}</span>
            <span className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1">
                <Icon name="tabler:map-pin" /> {message.location}
              </span>
              {important.has(message.id) ? <Icon name="tabler:alert-circle" className="text-ds-danger" /> : null}
              {message.tag ? <ToneBadge tone={message.tag.tone}>{message.tag.label}</ToneBadge> : null}
            </span>
          </button>
        ))}
      </nav>
    </Card>
  );

  return (
    <div className="flex h-[calc(100vh-200px)] gap-1.25">
      <ResponsivePane title="Inbox" open={listOpen} onClose={() => setListOpen(false)} className="h-full w-70 shrink-0 overflow-y-auto">
        {list}
      </ResponsivePane>
      <Card className="h-full min-w-0 flex-1" bodyClassName="overflow-y-auto">
        <div className="mb-3 lg:hidden">
          <PaneToggle label="Open inbox" onClick={() => setListOpen(true)} />
        </div>
        {active ? (
          <MessageReader
            key={active.id}
            message={active}
            important={important.has(active.id)}
            read={read.has(active.id)}
            onToggleImportant={() => setImportant((current) => toggled(current, active.id))}
            onToggleRead={() => setRead((current) => toggled(current, active.id))}
            onTrash={() => trash(active.id)}
          />
        ) : (
          <p className="text-ds-ink-muted-48">Inbox is empty.</p>
        )}
      </Card>
    </div>
  );
}
