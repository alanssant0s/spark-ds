import { cn } from "@ds";
import { SOFT_BG, TEXT_COLOR, type Tone } from "./tones";

const MAX_INITIALS = 2;

export type InitialsAvatarProps = {
  name: string;
  tone?: Tone;
  /** Tamanho e tipografia (ex.: `size-6 text-[10px]`). */
  className?: string;
};

function initialsOf(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, MAX_INITIALS)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Avatar circular com iniciais (no lugar das fotos do Paces). */
export function InitialsAvatar({ name, tone = "primary", className }: InitialsAvatarProps) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        SOFT_BG[tone],
        TEXT_COLOR[tone],
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}
