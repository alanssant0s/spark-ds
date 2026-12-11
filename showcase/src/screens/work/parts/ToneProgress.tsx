import type { WorkTone } from "@/data/work/types";
import { cn } from "@ds/lib/cn";
import { TONE_BAR } from "./tones";

export type ToneProgressProps = {
  /** Percentual 0–100. */
  value: number;
  tone: WorkTone;
  label: string;
  /** `md` = 6px (padrão do tema), `sm` = 5px (listas em tabela). */
  thickness?: "sm" | "md";
  className?: string;
};

const THICKNESS_CLASS = { sm: "h-1.25", md: "h-1.5" } as const;

const MAX_PERCENT = 100;

/** Barra fina de progresso em qualquer tom do Paces (o `ProgressBar` do DS só tem 4 tons). */
export function ToneProgress({ value, tone, label, thickness = "md", className }: ToneProgressProps) {
  const clamped = Math.max(0, Math.min(MAX_PERCENT, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={MAX_PERCENT}
      className={cn("w-full overflow-hidden rounded-ds-pill bg-ds-canvas-parchment", THICKNESS_CLASS[thickness], className)}
    >
      <div className={cn("h-full rounded-s-full transition-[width]", TONE_BAR[tone])} style={{ width: `${clamped}%` }} />
    </div>
  );
}
