import { cn } from "@ds/lib/cn";
import { FILL_BG, type Tone } from "./tones";

export type ToneProgressProps = {
  value: number;
  tone: Tone;
  label: string;
  /** Classe de altura (default `h-1.5`). */
  heightClass?: string;
  className?: string;
};

/** Barra de progresso fina que aceita qualquer tom do Spark (o `ProgressBar` do DS só tem 4). */
export function ToneProgress({ value, tone, label, heightClass = "h-1.5", className }: ToneProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("w-full overflow-hidden rounded-ds-pill bg-ds-surface-pearl", heightClass, className)}
    >
      <div className={cn("h-full rounded-ds-pill", FILL_BG[tone])} style={{ width: `${clamped}%` }} />
    </div>
  );
}
