import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@ds";
import { Icon } from "@/components/Icon";
import { TONE_SOLID, type FinanceTone } from "./ToneBadge";

export type ToneButtonShape = "text" | "icon" | "round";

const SIZE_CLASS = {
  sm: "rounded-ds-xs px-3 py-[5px] text-xs leading-normal",
  md: "h-9.25 rounded-ds-xs px-4 text-ds-caption",
  lg: "h-11.75 rounded-ds-xs px-5 text-lg",
} as const;

const SHAPE_CLASS: Record<Exclude<ToneButtonShape, "text">, string> = {
  icon: "size-9.25 rounded-ds-xs p-0 text-ds-caption",
  round: "size-9.25 rounded-full p-0 text-ds-caption",
};

/** Tons sólidos do Spark; `light` é o `bg-light` (cinza claro, texto escuro) do botão Edit. */
export type ButtonTone = Extract<FinanceTone, "primary" | "secondary" | "danger" | "info" | "success"> | "light";

const BUTTON_TONE_CLASS: Record<ButtonTone, string> = {
  primary: TONE_SOLID.primary,
  secondary: TONE_SOLID.secondary,
  danger: TONE_SOLID.danger,
  info: TONE_SOLID.info,
  success: TONE_SOLID.success,
  light: "bg-ds-surface-pearl text-ds-ink",
};

export type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  tone: ButtonTone;
  /** Ícone Iconify antes do texto. */
  icon?: string;
  size?: keyof typeof SIZE_CLASS;
  /** Ocupa toda a largura do contêiner. */
  fullWidth?: boolean;
  /** `icon` = quadrado só com ícone; `round` = círculo só com ícone (ambos exigem `aria-label`). */
  shape?: ToneButtonShape;
  children?: ReactNode;
  className?: string;
};

/**
 * Botão sólido nos tons do Spark (`secondary`, `danger`, `info`...), que o `Button` do DS não tem.
 * Mesma altura e raio do `Button size="sm"`.
 */
export function ToneButton({
  tone,
  icon,
  shape = "text",
  size = "md",
  fullWidth = false,
  className,
  children,
  type = "button",
  ...rest
}: ToneButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-1.5 font-ds-text font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:pointer-events-none disabled:opacity-50",
        shape === "text" ? SIZE_CLASS[size] : SHAPE_CLASS[shape],
        fullWidth && "w-full",
        BUTTON_TONE_CLASS[tone],
        className,
      )}
      {...rest}
    >
      {icon ? <Icon name={icon} className="size-4" /> : null}
      {children}
    </button>
  );
}
