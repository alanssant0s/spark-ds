import { cn } from "@ds";
import { SOFT_BG, TEXT_COLOR, type Tone } from "./tones";

export type PortraitPlaceholderProps = {
  name: string;
  tone: Tone;
  className?: string;
};

function initialsOf(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Retrato quadrado com iniciais (no lugar das fotos do Spark). */
export function PortraitPlaceholder({ name, tone, className }: PortraitPlaceholderProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "flex items-center justify-center rounded-ds-sm font-ds-text font-bold",
        SOFT_BG[tone],
        TEXT_COLOR[tone],
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}
