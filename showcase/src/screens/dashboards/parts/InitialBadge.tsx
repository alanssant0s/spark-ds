import { cn } from "@ds/lib/cn";
import { SOFT_BG, type Tone } from "./tones";

export type InitialBadgeProps = {
  text: string;
  tone: Tone;
  className?: string;
};

/** Círculo com a inicial do nome (avatar neutro das tabelas do Spark). */
export function InitialBadge({ text, tone, className }: InitialBadgeProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full font-ds-text text-ds-caption font-semibold uppercase",
        SOFT_BG[tone],
        className,
      )}
    >
      {text.charAt(0)}
    </span>
  );
}
