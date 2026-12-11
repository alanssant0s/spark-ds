import { useState } from "react";
import { Button, Modal, TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { PINS, type Pin } from "@/data/work/pins";
import type { WorkTone } from "@/data/work/types";

/** Sombra "papel colado" das notas (deslocada para baixo/direita, cor do texto escuro do tema). */
const PIN_SHADOW_CLASS = "shadow-[4px_3px_7px_color-mix(in_srgb,var(--color-ds-surface-tile-3)_10%,transparent)]";

/** Fundo de cada nota: o tom do tema a 10% de opacidade (papel pastel). */
const PIN_TONE_CLASS: Record<WorkTone, string> = {
  primary: "bg-ds-primary/10",
  secondary: "bg-ds-secondary/10",
  success: "bg-ds-success/10",
  info: "bg-ds-info/10",
  warning: "bg-ds-warning/10",
  danger: "bg-ds-danger/10",
  dark: "bg-ds-surface-tile-3/10",
};

/** Tons que as notas novas percorrem, em rodízio. */
const NEW_PIN_TONES: readonly WorkTone[] = ["primary", "danger", "warning", "info", "success", "secondary"];

const pad = (value: number) => String(value).padStart(2, "0");

/** "HH:mm:ss dd-MM-yyyy", o mesmo formato do carimbo das notas do tema. */
function formatStamp(date: Date): string {
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${time} ${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()}`;
}

export default function PinBoardScreen() {
  const [pins, setPins] = useState<readonly Pin[]>(PINS);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const closeModal = () => {
    setAdding(false);
    setTitle("");
    setText("");
  };

  const addPin = () => {
    if (!title.trim()) return;
    setPins((current) => [
      ...current,
      {
        id: `pin-new-${current.length + 1}`,
        tone: NEW_PIN_TONES[current.length % NEW_PIN_TONES.length],
        stamp: formatStamp(new Date()),
        title: title.trim(),
        text: text.trim(),
      },
    ]);
    closeModal();
  };

  return (
    <div className="p-12.5">
      <ul className="mx-auto flex max-w-225 flex-wrap justify-center gap-5">
        {pins.map((pin) => (
          <li key={pin.id} className={`group relative size-52.5 p-3.5 transition-transform duration-300 hover:scale-110 ${PIN_SHADOW_CLASS} ${PIN_TONE_CLASS[pin.tone]}`}>
            <p className="mb-4 text-end font-ds-text text-[11px] text-ds-ink">{pin.stamp}</p>
            <h4 className="mb-2 text-[15px] text-ds-ink">{pin.title}</h4>
            <p className="mb-4 overflow-hidden font-ds-text text-ds-body text-ds-ink">{pin.text}</p>
            <button
              type="button"
              aria-label={`Delete note ${pin.title}`}
              onClick={() => setPins((current) => current.filter((item) => item.id !== pin.id))}
              className="absolute bottom-3 end-3 inline-flex cursor-pointer border-0 bg-transparent p-0 text-ds-ink hover:text-ds-danger focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
            >
              <Icon name="tabler:trash" className="size-4" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-28 flex justify-center">
        <button
          type="button"
          aria-label="Add note"
          onClick={() => setAdding(true)}
          className="inline-flex size-9.25 items-center justify-center rounded-ds-xs bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon name="tabler:plus" className="size-4" />
        </button>
      </div>

      <Modal
        open={adding}
        onClose={closeModal}
        title="Add Note"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="pearl" size="sm" onClick={closeModal}>
              Cancel
            </Button>
            <Button size="sm" disabled={!title.trim()} onClick={addPin}>
              Add Note
            </Button>
          </div>
        }
      >
        <div className="grid gap-4">
          <TextField label="Title" value={title} onChange={(event) => setTitle(event.target.value)} />
          <TextArea label="Note" value={text} onChange={(event) => setText(event.target.value)} />
        </div>
      </Modal>
    </div>
  );
}
