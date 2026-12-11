import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { BadgeAppearance, BadgeShape } from "../../../data/ui/badges";
import type { ButtonTone, Tone } from "../../../data/ui/tones";
import { toneOutline, toneSoft, toneSolid } from "./tones";

const shapeClass: Record<BadgeShape, string> = {
  default: "rounded-ds-sm px-[0.5em] py-[0.15em]",
  pill: "rounded-full px-[0.75em] py-[0.15em]",
  label: "rounded-none px-[0.8em] py-0.5",
  square: "size-4 rounded-ds-sm",
  circle: "size-4 rounded-full",
};

export type ToneBadgeProps = {
  tone?: ButtonTone;
  appearance?: BadgeAppearance;
  shape?: BadgeShape;
  className?: string;
  children?: ReactNode;
};

function appearanceClass(tone: ButtonTone, appearance: BadgeAppearance): string {
  if (appearance === "solid") return tone === "default" ? cn("border", toneSolid[tone]) : toneSolid[tone];
  const fallback: Tone = tone === "default" ? "primary" : tone;
  return appearance === "outline" ? cn("border", toneOutline[fallback]) : toneSoft[fallback];
}

/** Badge do Paces (`.badge`): sólido, contorno ou `bg-*\/15`, em formato padrão, pílula, rótulo, quadrado ou círculo. */
export function ToneBadge({
  tone = "primary",
  appearance = "solid",
  shape = "default",
  className,
  children,
}: ToneBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-1 align-middle font-ds-text text-[0.75em] font-semibold",
        appearanceClass(tone, appearance),
        shapeClass[shape],
        className,
      )}
    >
      {children}
    </span>
  );
}
