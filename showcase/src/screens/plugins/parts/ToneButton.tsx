import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type ButtonTone =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "dark"
  | "light";

export type ToneButtonSize = "sm" | "md";

type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  tone?: ButtonTone;
  size?: ToneButtonSize;
  /** Botão quadrado só com ícone (exige `aria-label`). */
  iconOnly?: boolean;
  className?: string;
  children: ReactNode;
};

const TONE_CLASS: Record<ButtonTone, string> = {
  primary: "bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus",
  secondary: "bg-ds-secondary text-ds-on-primary hover:opacity-90",
  success: "bg-ds-success text-ds-on-primary hover:opacity-90",
  info: "bg-ds-info text-ds-on-primary hover:opacity-90",
  warning: "bg-ds-warning text-ds-on-primary hover:opacity-90",
  danger: "bg-ds-danger text-ds-on-primary hover:opacity-90",
  dark: "bg-ds-ink text-ds-on-dark hover:opacity-90",
  light: "bg-ds-surface-pearl text-ds-ink hover:bg-ds-canvas-parchment",
};

const SIZE_CLASS: Record<ToneButtonSize, string> = {
  sm: "h-8 gap-2 border border-transparent px-3 text-xs",
  md: "h-9 gap-1.5 px-4 text-ds-body",
};

const ICON_ONLY_CLASS: Record<ToneButtonSize, string> = {
  sm: "size-8 text-ds-body",
  md: "size-9 text-ds-body",
};

/**
 * Botão com a cor semântica do Paces (`btn bg-success text-white`...).
 * O `Button` do DS só tem variantes de marca, então as cores semânticas ficam aqui.
 */
export function ToneButton({
  tone = "primary",
  size = "md",
  iconOnly = false,
  className,
  type = "button",
  children,
  ...props
}: ToneButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-ds-sm font-ds-text font-medium whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-50",
        TONE_CLASS[tone],
        iconOnly ? ICON_ONLY_CLASS[size] : SIZE_CLASS[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
