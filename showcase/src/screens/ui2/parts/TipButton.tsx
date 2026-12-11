import type { ReactNode } from "react";
import { Tooltip, type TooltipSide } from "@ds";
import { cn } from "@ds/lib/cn";
import { ToneButton } from "./ToneButton";
import { toneFloating, type Tone } from "./tones";

export type TipButtonProps = {
  label: string;
  tip: ReactNode;
  side?: TooltipSide;
  tone?: Tone;
  /** Cor do balão; omitida = padrão escuro do DS. */
  tipTone?: Tone;
  disabled?: boolean;
};

/**
 * Botão com tooltip. O alvo do tooltip é um `span` focável: botões desabilitados não
 * disparam `mouseenter`, então o wrapper recebe o hover e o botão perde `pointer-events`.
 */
export function TipButton({ label, tip, side = "top", tone = "primary", tipTone, disabled = false }: TipButtonProps) {
  return (
    <Tooltip content={tip} side={side} className={cn("max-w-[11.5rem]", tipTone && toneFloating[tipTone])}>
      <span className="inline-block" tabIndex={disabled ? 0 : undefined}>
        <ToneButton tone={tone} disabled={disabled} className={disabled ? "pointer-events-none" : undefined}>
          {label}
        </ToneButton>
      </span>
    </Tooltip>
  );
}
