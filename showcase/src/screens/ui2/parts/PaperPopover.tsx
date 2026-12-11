import { Popover } from "@ds";
import type { PopoverExample } from "@/data/ui2/popovers";
import { ToneButton } from "./ToneButton";

/**
 * Overrides (`!`) do `Popover` do DS para a largura do Paces (`w-70`), corpo com `p-5` e
 * cabeçalho cinza. O DS tem largura fixa `w-64` e corpo compacto.
 */
const PAPER_CLASS =
  "w-70! [&>div:first-child:not(:last-child)]:bg-ds-canvas-parchment [&>div:last-child]:p-5! [&>div:last-child]:text-ds-body!";

/** Popover por clique (DS) com botão colorido. Fecha ao clicar fora ou com Escape. */
export function PaperPopover({ label, title, body, placement, tone }: PopoverExample) {
  return (
    <Popover
      placement={placement}
      title={title}
      className={PAPER_CLASS}
      trigger={(triggerProps) => (
        <ToneButton type="button" tone={tone} {...triggerProps}>
          {label}
        </ToneButton>
      )}
    >
      {body}
    </Popover>
  );
}

/**
 * Popover sobre botão desabilitado: o `span` focável recebe o clique e o botão perde `pointer-events`,
 * como recomenda o Paces.
 */
export function DisabledPopover({ label, body }: { label: string; body: string }) {
  return (
    <Popover
      placement="top"
      className={PAPER_CLASS}
      trigger={(triggerProps) => (
        <span tabIndex={0} className="inline-block" {...triggerProps} role="button">
          <ToneButton type="button" disabled className="pointer-events-none">
            {label}
          </ToneButton>
        </span>
      )}
    >
      {body}
    </Popover>
  );
}
