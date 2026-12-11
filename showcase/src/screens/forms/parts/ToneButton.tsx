import type { ButtonHTMLAttributes } from "react";
import { cn } from "@ds/lib/cn";
import { TONE_BG, TONE_BORDER, TONE_ON_SOLID, TONE_SOFT_BG, TONE_TEXT, type Tone } from "./tones";
import { FOCUS_RING_CLASS } from "./fieldStyles";

export type ButtonAppearance = "solid" | "outline" | "soft";
export type ButtonTone = Tone | "light";

const OUTLINE_HOVER: Record<ButtonTone, string> = {
  primary: "hover:bg-ds-primary hover:text-ds-on-primary",
  secondary: "hover:bg-ds-secondary hover:text-ds-on-primary",
  success: "hover:bg-ds-success hover:text-ds-on-primary",
  info: "hover:bg-ds-info hover:text-ds-on-primary",
  warning: "hover:bg-ds-warning hover:text-ds-on-primary",
  danger: "hover:bg-ds-danger hover:text-ds-on-primary",
  dark: "hover:bg-ds-surface-tile-1 hover:text-ds-on-primary",
  light: "hover:bg-ds-canvas-parchment",
};

function appearanceClass(tone: ButtonTone, appearance: ButtonAppearance): string {
  if (tone === "light") {
    return "border-ds-hairline bg-ds-canvas-parchment text-ds-ink hover:text-ds-primary";
  }
  if (appearance === "solid") return cn("border-transparent hover:opacity-90", TONE_BG[tone], TONE_ON_SOLID);
  if (appearance === "soft") {
    return cn("border-transparent", TONE_SOFT_BG[tone], TONE_TEXT[tone], OUTLINE_HOVER[tone]);
  }
  return cn("bg-transparent", TONE_BORDER[tone], TONE_TEXT[tone], OUTLINE_HOVER[tone]);
}

export type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> & {
  tone?: ButtonTone;
  appearance?: ButtonAppearance;
  pill?: boolean;
  /** Botão quadrado só com ícone. */
  iconOnly?: boolean;
  /** Sem raio no lado correspondente, para encaixar em grupos. */
  flat?: "start" | "end" | "both";
  size?: "sm" | "md";
};

const FLAT_CLASS = {
  start: "rounded-s-none",
  end: "rounded-e-none",
  both: "rounded-none",
} as const;

/** Botão `.btn` do Spark (37px, raio 4px) nos tons do tema. */
export function ToneButton({
  tone = "primary",
  appearance = "solid",
  pill = false,
  iconOnly = false,
  flat,
  size = "md",
  className,
  type = "button",
  ...props
}: ToneButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 border border-solid font-ds-text font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        FOCUS_RING_CLASS,
        size === "md" ? "h-9.25 text-ds-body" : "h-7.5 text-ds-caption",
        iconOnly ? (size === "md" ? "w-9.25 px-0" : "w-7.5 px-0") : "px-4",
        pill ? "rounded-full" : "rounded-ds-xs",
        flat && FLAT_CLASS[flat],
        appearanceClass(tone, appearance),
        className,
      )}
      {...props}
    />
  );
}
