import { useState } from "react";
import { Card, DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import { MAIL_THREAD, MAIL_THREAD_SUBJECT, type MailThreadMessage } from "@/data/comms/emails";
import { IconTipButton } from "./parts/IconTipButton";
import { MailBody } from "./parts/MailBody";
import { MailLayout } from "./parts/MailLayout";
import { ReplyEditor } from "./parts/ReplyEditor";
import { ToneButton } from "./parts/ToneButton";
import { UserAvatar } from "./parts/UserAvatar";

const HEADER_ACTIONS = [
  { icon: "tabler:trash", label: "Delete" },
  { icon: "tabler:mail-opened", label: "Mark as Read" },
  { icon: "tabler:archive", label: "Archive" },
  { icon: "tabler:folder", label: "Move to Folder" },
];

const MESSAGE_ACTIONS = [
  { icon: "tabler:star-filled", label: "Starred", className: "text-ds-warning" },
  { icon: "tabler:mail-forward", label: "Forward", className: "" },
  { icon: "tabler:mail-opened", label: "Mark as Read", className: "" },
];

function initiallyExpanded(): Record<string, boolean> {
  return Object.fromEntries(MAIL_THREAD.map((message) => [message.id, Boolean(message.expanded)]));
}

function ThreadMessage({ message, open, onToggle, last }: { message: MailThreadMessage; open: boolean; onToggle: () => void; last: boolean }) {
  return (
    <div className={["py-5", last ? "" : "border-b border-dashed border-ds-hairline"].join(" ")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={onToggle} aria-expanded={open} className="flex cursor-pointer items-center text-start">
          <UserAvatar name={message.senderName} size="md" />
          <span className="ms-2.5 overflow-hidden">
            <span className="block font-semibold text-ds-ink">{message.senderName}</span>
            <span className="block text-ds-ink-muted-48">{message.senderEmail}</span>
          </span>
        </button>
        <div className="flex items-center gap-1 md:ms-auto">
          {MESSAGE_ACTIONS.map((action) => (
            <button
              key={action.label}
              type="button"
              aria-label={action.label}
              className={["inline-flex size-8 cursor-pointer items-center justify-center rounded-ds-full hover:bg-ds-canvas-parchment", action.className].join(" ")}
            >
              <Icon name={action.icon} />
            </button>
          ))}
          <span className="ms-2 text-ds-fine-print text-ds-ink-muted-48">{message.sentAt}</span>
        </div>
      </div>
      {open ? (
        <div className="mt-7.5">
          <MailBody blocks={message.body} />
          {message.attachments ? (
            <div className="mt-5">
              <h4 className="text-ds-caption text-ds-ink-muted-48">{message.attachments.length} Attachments</h4>
              <div className="mt-4 flex flex-wrap gap-5">
                {message.attachments.map((file) => (
                  <div key={file.name} className="group relative flex items-center gap-2.5 rounded-ds-xs border border-dashed border-ds-hairline p-2.5 text-start">
                    <Icon name={file.icon} className={["size-6", file.tone === "danger" ? "text-ds-danger" : "text-ds-secondary"].join(" ")} />
                    <div>
                      <h4 className="mb-1.25 group-hover:text-ds-primary">{file.name}</h4>
                      <p className="text-ds-fine-print">{file.size}</p>
                    </div>
                    <Icon name="tabler:download" className="size-6 text-ds-ink-muted-48" />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function EmailDetailsScreen() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(initiallyExpanded);
  const [replying, setReplying] = useState(false);

  return (
    <MailLayout primaryLabel="Compose" primaryHref="#apps-email-compose">
      {(paneToggle) => (
        <Card
          flush
          className="h-full rounded-none lg:rounded-ds-lg"
          bodyClassName="flex min-h-0 flex-col"
          footer={
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ToneButton tone="dark" look="bordered" size="sm" onClick={() => setReplying(true)}>
                <Icon name="tabler:corner-up-left" className="size-4" /> Reply
              </ToneButton>
              <ToneButton tone="dark" look="bordered" size="sm">
                <Icon name="tabler:corner-up-right-double" className="size-4" /> Forward
              </ToneButton>
              <ToneButton tone="dark" look="bordered" size="sm">
                <Icon name="tabler:printer" className="size-4" /> Print
              </ToneButton>
            </div>
          }
        >
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-ds-hairline px-5 py-3">
            <div className="flex flex-wrap items-center gap-1.25">
              {paneToggle}
              <a
                href="#apps-email-inbox"
                aria-label="Back to Inbox"
                className="inline-flex size-7.5 items-center justify-center rounded-ds-sm border border-ds-hairline text-ds-ink hover:text-ds-primary"
              >
                <Icon name="tabler:arrow-left" />
              </a>
              {HEADER_ACTIONS.map((action) => (
                <IconTipButton key={action.label} icon={action.icon} label={action.label} />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <IconTipButton icon="tabler:corner-up-right-double" label="Forward thread" look="plain" className="rounded-ds-full! text-ds-secondary!" />
              <DropdownMenu
                trigger={<IconTipButton icon="tabler:dots-vertical" label="More actions" look="plain" className="rounded-ds-full!" />}
                items={[
                  { id: "mute", label: "Mute thread", onSelect: () => undefined },
                  { id: "print", label: "Print", onSelect: () => undefined },
                ]}
              />
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5">
            <h4 className="sticky top-0 z-10 bg-ds-canvas py-5 text-ds-body-strong text-ds-ink">{MAIL_THREAD_SUBJECT}</h4>
            {MAIL_THREAD.map((message, index) => (
              <ThreadMessage
                key={message.id}
                message={message}
                open={expanded[message.id]}
                last={index === MAIL_THREAD.length - 1}
                onToggle={() => setExpanded((current) => ({ ...current, [message.id]: !current[message.id] }))}
              />
            ))}
            {replying ? (
              <div className="sticky bottom-0 z-10 bg-ds-canvas pt-2">
                <ReplyEditor onClose={() => setReplying(false)} />
              </div>
            ) : null}
          </div>
        </Card>
      )}
    </MailLayout>
  );
}
