import { useState, type FormEvent } from "react";
import { Card, Select, TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { TICKET_PRIORITY_OPTIONS, TICKET_STATUS_OPTIONS } from "@/data/comms/tickets";
import { ToneButton } from "./parts/ToneButton";

type TicketDraft = {
  requester: string;
  email: string;
  subject: string;
  priority: string;
  status: string;
  tags: string;
  description: string;
};

const EMPTY_DRAFT: TicketDraft = { requester: "", email: "", subject: "", priority: "", status: "", tags: "", description: "" };

/** Status aceitos na criação (o tema omite "Open" e "Escalated"). */
const CREATE_STATUS_OPTIONS = TICKET_STATUS_OPTIONS.filter((status) => status !== "Open" && status !== "Escalated");

const toOptions = (values: readonly string[]) => [{ value: "", label: "Choose..." }, ...values.map((value) => ({ value, label: value }))];
const PRIORITY_OPTIONS = toOptions(TICKET_PRIORITY_OPTIONS);
const STATUS_OPTIONS = toOptions(CREATE_STATUS_OPTIONS);

export default function TicketCreateScreen() {
  const [draft, setDraft] = useState<TicketDraft>(EMPTY_DRAFT);
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof TicketDraft>(key: K, value: TicketDraft[K]) => setDraft((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setDraft(EMPTY_DRAFT);
    setSubmitted(false);
  };

  return (
    <div className="mx-auto w-full 2xl:w-10/12">
      <Card>
        <form onSubmit={handleSubmit} onReset={handleReset}>
          <div className="grid grid-cols-1 gap-x-2.5 gap-y-5 md:grid-cols-2">
            <TextField
              label="Requester Name"
              className="md:col-span-2"
              placeholder="Enter your full name"
              value={draft.requester}
              onChange={(event) => update("requester", event.target.value)}
            />
            <TextField
              label="Email Address"
              type="email"
              className="md:col-span-2"
              placeholder="you@example.com"
              value={draft.email}
              onChange={(event) => update("email", event.target.value)}
            />
            <TextField
              label="Ticket Subject"
              className="md:col-span-2"
              placeholder="Brief summary of the issue"
              value={draft.subject}
              onChange={(event) => update("subject", event.target.value)}
            />
            <Select label="Priority" options={PRIORITY_OPTIONS} value={draft.priority} onValueChange={(value) => update("priority", value)} />
            <Select label="Status" options={STATUS_OPTIONS} value={draft.status} onValueChange={(value) => update("status", value)} />
            <TextField
              label="Tags (comma-separated)"
              className="md:col-span-2"
              placeholder="e.g. login, error, payment"
              value={draft.tags}
              onChange={(event) => update("tags", event.target.value)}
            />
            <div className="md:col-span-2">
              <TextArea
                label="Description"
                rows={5}
                placeholder="Describe the issue in detail..."
                value={draft.description}
                onChange={(event) => update("description", event.target.value)}
              />
            </div>
          </div>

          <div className="mt-7.5 flex flex-wrap justify-center gap-3">
            <ToneButton type="submit" tone="primary">
              <Icon name="tabler:plus" /> Submit Ticket
            </ToneButton>
            <ToneButton type="reset" tone="secondary" look="outline">
              <Icon name="tabler:refresh" /> Reset
            </ToneButton>
          </div>
          {submitted ? (
            <p role="status" className="mt-4 text-center text-ds-success">
              Ticket submitted (demo only).
            </p>
          ) : null}
        </form>
      </Card>
    </div>
  );
}
