import { useEffect, useState, type FormEvent } from "react";
import { Modal, Select, TextField } from "@ds";
import { CALENDAR_TONE_OPTIONS, type CalendarEvent } from "@/data/comms/calendar";
import type { AvatarTone } from "@/data/comms/people";
import { ToneButton } from "../parts/ToneButton";

export type EventDraft = {
  /** Presente ao editar um evento existente. */
  id?: string;
  title: string;
  tone: AvatarTone;
  start: string;
  end: string;
  allDay: boolean;
};

export type EventModalProps = {
  draft: EventDraft | null;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
};

/** Modal de criar/editar evento (título + categoria; datas vêm do clique no calendário). */
export function EventModal({ draft, onClose, onSave, onDelete }: EventModalProps) {
  const [title, setTitle] = useState("");
  const [tone, setTone] = useState<AvatarTone>("primary");

  useEffect(() => {
    if (draft) {
      setTitle(draft.title);
      setTone(draft.tone);
    }
  }, [draft]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft || !title.trim()) return;
    onSave({ id: draft.id, title: title.trim(), tone, start: draft.start, end: draft.end, allDay: draft.allDay });
  };

  const editing = Boolean(draft?.id);

  return (
    <Modal
      open={draft !== null}
      onClose={onClose}
      title={editing ? "Edit Event" : "Add Event"}
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          {editing && draft?.id ? (
            <ToneButton tone="danger" onClick={() => onDelete(draft.id as string)}>
              Delete
            </ToneButton>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <ToneButton tone="secondary" look="outline" onClick={onClose}>
              Cancel
            </ToneButton>
            <ToneButton tone="primary" type="submit" form="calendar-event-form" disabled={!title.trim()}>
              Save
            </ToneButton>
          </div>
        </div>
      }
    >
      <form id="calendar-event-form" onSubmit={submit} className="flex flex-col gap-5">
        <TextField label="Event Name" placeholder="Insert Event Name" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <Select label="Category" options={CALENDAR_TONE_OPTIONS} value={tone} onValueChange={(value) => setTone(value as AvatarTone)} />
      </form>
    </Modal>
  );
}
