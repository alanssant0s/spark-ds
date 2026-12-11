import { cn } from "@ds/lib/cn";
import type { PhotoKey, Tone } from "@/data/crm/types";
import { TONE_SOLID } from "./tone";

export type BigAvatarSize = "xs" | "md" | "lg" | "xl";

const SIZE_CLASS: Record<BigAvatarSize, string> = {
  xs: "size-6 text-xs",
  md: "size-12 text-base",
  lg: "size-16 text-xl",
  xl: "size-18 text-xl",
};

export type BigAvatarProps = {
  name: string;
  /** Foto do tema (`public/images/users/<photo>.jpg`). Sem foto, mostra as iniciais. */
  photo?: PhotoKey;
  /** Cor do círculo de iniciais (padrão: escuro). */
  tone?: Tone;
  size?: BigAvatarSize;
  className?: string;
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Avatar em tamanhos maiores que os do `Avatar` do DS (`size-16`/`size-18` do Spark): foto ou iniciais. */
export function BigAvatar({ name, photo, tone = "neutral", size = "lg", className }: BigAvatarProps) {
  if (photo) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}images/users/${photo}.jpg`}
        alt={name}
        className={cn("shrink-0 rounded-ds-full object-cover", SIZE_CLASS[size], className)}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-ds-full font-ds-text font-semibold",
        tone === "neutral" ? "bg-ds-surface-black text-white" : TONE_SOLID[tone],
        SIZE_CLASS[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
