import { useState } from "react";
import { Button, Modal, TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { ToneButton } from "../parts/ToneButton";
import { UserAvatar } from "../parts/UserAvatar";

const CALL_PARTICIPANT = "Fabio Duarte";

export type NewChatModalProps = { open: boolean; onClose: () => void };

/** Modal "Start New Chat" (destinatário + mensagem). */
export function NewChatModal({ open, onClose }: NewChatModalProps) {
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const close = () => {
    setRecipient("");
    setMessage("");
    onClose();
  };
  return (
    <Modal
      open={open}
      onClose={close}
      title="Start New Chat"
      footer={
        <>
          <Button variant="pearl" size="sm" onClick={close}>
            Cancel
          </Button>
          <Button size="sm" onClick={close}>
            Send Message
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <TextField label="Recipient" placeholder="Enter recipient name" value={recipient} onChange={(event) => setRecipient(event.target.value)} />
        <TextArea label="Message" placeholder="Type your message..." rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
      </div>
    </Modal>
  );
}

export type CallKind = "video" | "audio";

export type CallModalProps = { kind: CallKind | null; onClose: () => void };

const CALL_COPY: Record<CallKind, { title: string; status: string; toggles: [string, string]; hint: string }> = {
  video: {
    title: "Starting Video Call",
    status: "Connecting to call...",
    toggles: ["Camera On", "Mic On"],
    hint: "Make sure your devices are connected before starting the call",
  },
  audio: {
    title: "Starting Audio Call",
    status: "Calling...",
    toggles: ["Mic On", "Speaker On"],
    hint: "Ensure your microphone is working properly",
  },
};

/** Modal de chamada (vídeo ou áudio) com estado visual estático. */
export function CallModal({ kind, onClose }: CallModalProps) {
  const copy = kind ? CALL_COPY[kind] : null;
  return (
    <Modal open={kind !== null} onClose={onClose} title={copy?.title ?? "Call"}>
      {copy ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <UserAvatar name={CALL_PARTICIPANT} size="xl" />
          <h5 className="text-ds-ink">{CALL_PARTICIPANT}</h5>
          <p className="text-ds-ink-muted-48">{copy.status}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {copy.toggles.map((label) => (
              <ToneButton key={label} tone="success" look="soft" size="sm">
                <Icon name="tabler:circle-check" /> {label}
              </ToneButton>
            ))}
            <ToneButton tone="danger" size="sm" onClick={onClose}>
              <Icon name="tabler:phone-off" /> End Call
            </ToneButton>
          </div>
          <p className="mt-3 text-ds-fine-print text-ds-ink-muted-48">{copy.hint}</p>
        </div>
      ) : null}
    </Modal>
  );
}
