import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { CHAT_CONVERSATIONS } from "@/data/comms/chat";
import { TICKET_DETAIL } from "@/data/comms/tickets";
import { ActivityTimeline } from "./parts/ActivityTimeline";
import { CompactChatCard } from "./parts/CompactChatCard";
import { MetaLabel } from "./parts/MetaLabel";
import { ToneBadge } from "./parts/ToneBadge";
import { toneButtonClass } from "./parts/ToneButton";
import { UserAvatar } from "./parts/UserAvatar";

/** Quantidade de mensagens de exemplo exibidas no chat lateral. */
const CHAT_SAMPLE_SIZE = 7;
const CHAT_CONTACT = CHAT_CONVERSATIONS[0];

function PersonField({ label, name }: { label: string; name: string }) {
  return (
    <div>
      <MetaLabel>{label}</MetaLabel>
      <div className="flex items-center gap-2.5">
        <UserAvatar name={name} size="sm" />
        <span>{name}</span>
      </div>
    </div>
  );
}

export default function TicketDetailsScreen() {
  const { ticket, description, tags, activity } = TICKET_DETAIL;

  return (
    <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-3">
      <Card
        className="lg:col-span-2"
        title={
          <>
            {ticket.id} - <span className="text-ds-caption font-normal text-ds-ink-muted-48">{ticket.subject}</span>
          </>
        }
        actions={<ToneBadge tone={ticket.statusTone}>{ticket.status}</ToneBadge>}
      >
        <div className="mb-7.5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
          <PersonField label="Requested By" name={ticket.requester} />
          <PersonField label="Assigned Agent" name={ticket.agent} />
        </div>

        <div className="mb-7.5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
          <div>
            <MetaLabel>Priority</MetaLabel>
            <ToneBadge tone={ticket.priorityTone}>{ticket.priority}</ToneBadge>
          </div>
          <div>
            <MetaLabel>Created On</MetaLabel>
            <p>
              {ticket.createdDate} <small className="text-ds-ink-muted-48">{ticket.createdTime}</small>
            </p>
          </div>
          <div>
            <MetaLabel>Due Date</MetaLabel>
            <p>{ticket.dueDate}</p>
          </div>
        </div>

        <div className="mb-7.5">
          <MetaLabel>Description</MetaLabel>
          <p>{description}</p>
        </div>

        <div className="mb-7.5">
          <MetaLabel>Tags</MetaLabel>
          <div className="inline-flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <ToneBadge key={tag} tone="light">
                {tag}
              </ToneBadge>
            ))}
          </div>
        </div>

        <div className="mb-7.5">
          <MetaLabel className="mb-7.5">Activity:</MetaLabel>
          <ActivityTimeline items={activity} />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a href="#apps-ticket-create" className={toneButtonClass({ tone: "primary" })}>
            <Icon name="tabler:pencil" /> Edit Ticket
          </a>
          <a href="#apps-ticket-list" className={toneButtonClass({ tone: "danger" })}>
            <Icon name="tabler:x" /> Close Ticket
          </a>
          <a href="#apps-ticket-list" className={toneButtonClass({ tone: "secondary", look: "outline" })}>
            <Icon name="tabler:arrow-left" /> Back to List
          </a>
        </div>
      </Card>

      <CompactChatCard title="Chat" contactName={CHAT_CONTACT.contactName} initialMessages={CHAT_CONTACT.messages.slice(0, CHAT_SAMPLE_SIZE)} />
    </div>
  );
}
