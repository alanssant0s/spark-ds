import { useState, type FormEvent } from "react";
import { Card, TextArea } from "@ds";
import { IconTipButton } from "../parts/IconTipButton";
import { ToneButton } from "../parts/ToneButton";

const ATTACHMENTS = [
  { icon: "tabler:user", label: "Tag people" },
  { icon: "tabler:map-pin", label: "Add location" },
  { icon: "tabler:camera", label: "Add photo" },
  { icon: "tabler:mood-smile", label: "Add emoji" },
];

/** Caixa "What's on your mind?"; ao postar, o texto vai para o topo do feed. */
export function PostComposer({ onPost }: { onPost: (text: string) => void }) {
  const [draft, setDraft] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onPost(text);
    setDraft("");
  };

  return (
    <Card>
      <form onSubmit={submit}>
        <h5 className="mb-2.5 text-ds-body">What&apos;s on your mind?</h5>
        <TextArea aria-label="Share your thoughts" rows={3} placeholder="Share your thoughts..." value={draft} onChange={(event) => setDraft(event.target.value)} />
        <div className="flex justify-between pt-2.5">
          <div className="flex gap-1.25">
            {ATTACHMENTS.map((attachment) => (
              <IconTipButton key={attachment.icon} icon={attachment.icon} label={attachment.label} look="soft" />
            ))}
          </div>
          <ToneButton type="submit" tone="dark" size="sm" disabled={!draft.trim()}>
            Post
          </ToneButton>
        </div>
      </form>
    </Card>
  );
}
