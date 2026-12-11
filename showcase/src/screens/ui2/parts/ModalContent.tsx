import { Button } from "@ds";
import {
  MODAL_INTRO_HEADING,
  MODAL_INTRO_TEXT,
  MODAL_OVERFLOW_HEADING,
  MODAL_OVERFLOW_PARAGRAPHS,
} from "@/data/ui2/modals";

/** Corpo padrão dos modais de exemplo: "Text in a modal" + texto longo. */
export function ModalSampleBody() {
  return (
    <>
      <h5 className="mb-2 font-ds-text text-ds-body font-semibold text-ds-ink">{MODAL_INTRO_HEADING}</h5>
      <p className="mb-4">{MODAL_INTRO_TEXT}</p>
      <hr className="my-4 border-ds-hairline" />
      <h5 className="mb-2 font-ds-text text-ds-body font-semibold text-ds-ink">{MODAL_OVERFLOW_HEADING}</h5>
      {MODAL_OVERFLOW_PARAGRAPHS.map((text, index) => (
        <p key={text} className={index === MODAL_OVERFLOW_PARAGRAPHS.length - 1 ? undefined : "mb-4"}>
          {text}
        </p>
      ))}
    </>
  );
}

/** Corpo curto (só o primeiro bloco). */
export function ModalShortBody() {
  return (
    <>
      <h5 className="mb-2 font-ds-text text-ds-body font-semibold text-ds-ink">{MODAL_INTRO_HEADING}</h5>
      <p>{MODAL_INTRO_TEXT}</p>
    </>
  );
}

/** Rodapé "Close" + "Save changes". */
export function ModalActions({ onClose }: { onClose: () => void }) {
  return (
    <>
      <Button variant="pearl" size="md" onClick={onClose}>
        Close
      </Button>
      <Button variant="primary" size="md" onClick={onClose}>
        Save changes
      </Button>
    </>
  );
}
