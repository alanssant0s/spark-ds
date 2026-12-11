import type { ReactNode } from "react";
import { useState } from "react";
import { Card, DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import { COMPOSE_DEFAULT_BODY_HTML } from "@/data/comms/emails";
import { IconTipButton } from "./parts/IconTipButton";
import { MailLayout } from "./parts/MailLayout";
import { RichTextEditor } from "./parts/RichTextEditor";

type RecipientRowProps = { label: string; value: string; onChange: (value: string) => void; trailing?: ReactNode };

function RecipientRow({ label, value, onChange, trailing }: RecipientRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-dashed border-ds-hairline px-5 py-3">
      <label className="flex min-w-0 grow items-center gap-2">
        <span className="text-ds-caption font-semibold text-ds-ink">{label}</span>
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Enter emails.."
          className="h-9 min-w-0 grow border-0 bg-transparent px-2 text-ds-body text-ds-ink outline-none placeholder:text-ds-ink-muted-48"
        />
      </label>
      {trailing}
    </div>
  );
}

const SEND_MENU = ["Send & Archive", "Schedule Send", "Save as Draft", "Discard"];

export default function EmailComposeScreen() {
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [bcc, setBcc] = useState("");
  const [subject, setSubject] = useState("");
  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);
  const [status, setStatus] = useState("");

  const reportStatus = (text: string) => setStatus(text);

  return (
    <MailLayout primaryLabel="Back to Inbox" primaryHref="#apps-email-inbox">
      {(paneToggle) => (
        <Card flush className="h-full rounded-none lg:rounded-ds-lg" bodyClassName="flex min-h-0 flex-col">
          <div className="flex items-center gap-3 border-b border-dashed border-ds-hairline px-5 py-3">
            {paneToggle}
            <h4 className="text-ds-ink">Compose Message</h4>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <RecipientRow
              label="To:"
              value={to}
              onChange={setTo}
              trailing={
                <div className="flex gap-4 text-ds-caption">
                  <button type="button" className="cursor-pointer underline" aria-pressed={showCc} onClick={() => setShowCc((value) => !value)}>
                    Cc
                  </button>
                  <button type="button" className="cursor-pointer underline" aria-pressed={showBcc} onClick={() => setShowBcc((value) => !value)}>
                    Bcc
                  </button>
                </div>
              }
            />
            {showCc ? <RecipientRow label="Cc:" value={cc} onChange={setCc} /> : null}
            {showBcc ? <RecipientRow label="Bcc:" value={bcc} onChange={setBcc} /> : null}
            <div className="border-b border-dashed border-ds-hairline px-5 py-3">
              <input
                type="text"
                aria-label="Subject"
                placeholder="Subject"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className="h-9 w-full border-0 bg-transparent font-semibold text-ds-ink outline-none placeholder:font-normal placeholder:text-ds-ink-muted-48"
              />
            </div>
            <RichTextEditor label="Message body" initialHtml={COMPOSE_DEFAULT_BODY_HTML} />
            <div className="flex items-center justify-between gap-1.25 border-t border-ds-hairline bg-ds-canvas-parchment/60 p-2.5">
              <div className="flex items-center gap-3">
                <div className="inline-flex">
                  <button
                    type="button"
                    onClick={() => reportStatus("Message sent")}
                    className="inline-flex h-9.5 cursor-pointer items-center gap-1.5 rounded-s-ds-sm bg-ds-primary px-4 font-ds-text text-ds-caption font-medium text-ds-on-primary hover:bg-ds-primary-focus"
                  >
                    <Icon name="tabler:send-2" className="size-4" /> Send
                  </button>
                  <DropdownMenu
                    align="left"
                    trigger={
                      <button
                        type="button"
                        aria-label="More send options"
                        className="inline-flex h-9.5 w-9 cursor-pointer items-center justify-center rounded-e-ds-sm bg-ds-primary/85 text-ds-on-primary hover:bg-ds-primary-focus"
                      >
                        <Icon name="tabler:chevron-down" className="size-4" />
                      </button>
                    }
                    items={SEND_MENU.map((label) => ({ id: label, label, danger: label === "Discard", onSelect: () => reportStatus(label) }))}
                  />
                </div>
                <span role="status" className="text-ds-fine-print text-ds-ink-muted-48">
                  {status}
                </span>
              </div>
              <div className="flex gap-1.25">
                <IconTipButton icon="tabler:settings" label="Settings" look="soft" />
                <IconTipButton icon="tabler:trash" label="Delete" look="soft" className="bg-ds-danger/15! text-ds-danger! hover:bg-ds-danger! hover:text-ds-on-primary!" />
              </div>
            </div>
          </div>
        </Card>
      )}
    </MailLayout>
  );
}
