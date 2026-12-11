import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "@/components/Icon";
import type { Tone } from "@/data/ecommerce/types";
import { TONE_SOLID } from "./tones";

export type ToneButtonTone = Tone | "light" | "dark";
export type ToneButtonSize = "sm" | "md";

const LIGHT_CLASS = "bg-ds-canvas-parchment text-ds-primary hover:bg-ds-surface-pearl";
const DARK_CLASS = "bg-ds-ink text-ds-canvas";

const SIZE_CLASS: Record<ToneButtonSize, string> = {
  sm: "h-7.5 px-3",
  md: "h-9.25 px-4",
};

export type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  tone?: ToneButtonTone;
  size?: ToneButtonSize;
  /** Nome Iconify exibido antes do texto. */
  icon?: string;
  /** Ícone depois do texto (setas de navegação). */
  iconEnd?: string;
  className?: string;
  children?: ReactNode;
};

function toneClass(tone: ToneButtonTone): string {
  if (tone === "light") return LIGHT_CLASS;
  if (tone === "dark") return DARK_CLASS;
  return `${TONE_SOLID[tone]} hover:opacity-90`;
}

/** Botão no estilo do Paces: cheio no tom escolhido (rosa, verde, roxo...), claro ou escuro. */
export function ToneButton({ tone = "primary", size = "md", icon, iconEnd, className = "", type = "button", children, ...props }: ToneButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-ds-sm border-0 font-ds-text text-ds-caption font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-50 ${SIZE_CLASS[size]} ${toneClass(tone)} ${className}`}
      {...props}
    >
      {icon ? <Icon name={icon} className="size-4" /> : null}
      {children}
      {iconEnd ? <Icon name={iconEnd} className="size-4" /> : null}
    </button>
  );
}
