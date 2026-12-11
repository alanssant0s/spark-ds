import type { ButtonHTMLAttributes } from "react";
import { cn } from "@ds/lib/cn";
import type { ButtonAppearance, ButtonRounding, ButtonSize } from "../../../data/ui/buttons";
import type { ButtonTone, Tone } from "../../../data/ui/tones";
import { LIGHT_SOLID_MUTED_TEXT, toneGhost, toneHoverFill, toneOutline, toneSoft, toneSolid, toneSolidHover } from "./tones";

const sizeClass: Record<ButtonSize, string> = {
  sm: "px-3 py-1.25 text-xs",
  md: "px-4 py-1.75 text-sm",
  lg: "px-5 py-2.25 text-lg",
  xl: "px-6 py-2 text-lg",
  "sm-compact": "px-2 py-1.25 text-xs",
  "md-compact": "px-2 py-1.75 text-sm",
  "xl-compact": "px-4 py-2 text-lg",
  icon: "size-9.25 p-0 text-sm",
  "icon-xs": "size-7.5 p-0 text-sm",
  "icon-xl": "size-11.25 p-0 text-sm",
};

const roundingClass: Record<ButtonRounding, string> = {
  default: "rounded-ds-sm",
  pill: "rounded-full",
  none: "rounded-none",
  "no-end": "rounded-ds-sm rounded-e-none",
  "no-start": "rounded-ds-sm rounded-s-none",
  "no-top": "rounded-ds-sm rounded-t-none",
  "no-bottom": "rounded-ds-sm rounded-b-none",
};

export type ToneButtonStyle = {
  tone?: ButtonTone;
  appearance?: ButtonAppearance;
  rounding?: ButtonRounding;
  size?: ButtonSize;
  /** Ocupa toda a largura do contêiner (`.w-full`). */
  block?: boolean;
  /** `light` sólido com texto cinza (`text-default-700`) em vez de `text-dark`. */
  mutedLightText?: boolean;
  className?: string;
};

const BASE_CLASS =
  "relative inline-flex cursor-pointer items-center justify-center gap-2 border font-ds-text font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:pointer-events-none disabled:opacity-50";

/** Aparência do botão por estilo. `default` só existe em `solid`; nos demais cai em `primary`. */
function appearanceClass(tone: ButtonTone, appearance: ButtonAppearance, mutedLightText: boolean): string {
  if (appearance === "custom") return "border-0";
  if (appearance === "solid") {
    const solid = tone === "light" && mutedLightText ? LIGHT_SOLID_MUTED_TEXT : toneSolid[tone];
    return cn(solid, toneSolidHover[tone]);
  }

  const fallback: Tone = tone === "default" ? "primary" : tone;
  if (appearance === "outline") return cn(toneOutline[fallback], toneHoverFill[fallback]);
  if (appearance === "soft") return cn(toneSoft[fallback], toneHoverFill[fallback]);
  return cn(toneGhost[fallback], toneHoverFill[fallback]);
}

/** Classes do botão do Paces (`.btn`), reutilizáveis em `<a>`, `<input>` ou `<button>`. */
export function toneButtonClass({
  tone = "primary",
  appearance = "solid",
  rounding = "default",
  size = "md",
  block = false,
  mutedLightText = false,
  className,
}: ToneButtonStyle = {}): string {
  return cn(
    BASE_CLASS,
    appearanceClass(tone, appearance, mutedLightText),
    roundingClass[rounding],
    sizeClass[size],
    block && "w-full",
    className,
  );
}

export type ToneButtonProps = ToneButtonStyle & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

/** Botão do Paces com tons, contorno, soft, ghost, pílula e tamanhos. */
export function ToneButton({
  tone,
  appearance,
  rounding,
  size,
  block,
  mutedLightText,
  className,
  type = "button",
  ...rest
}: ToneButtonProps) {
  return (
    <button
      type={type}
      className={toneButtonClass({ tone, appearance, rounding, size, block, mutedLightText, className })}
      {...rest}
    />
  );
}
