import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { AvatarTone } from "@/data/comms/people";

export type ToneButtonStyle = "solid" | "outline" | "soft" | "light" | "bordered";
export type ToneButtonSize = "sm" | "md" | "lg";

export type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  tone: AvatarTone;
  look?: ToneButtonStyle;
  size?: ToneButtonSize;
  block?: boolean;
  className?: string;
  children: ReactNode;
};

const SOLID: Record<AvatarTone, string> = {
  primary: "bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus",
  secondary: "bg-ds-secondary text-ds-on-primary hover:brightness-95",
  info: "bg-ds-info text-ds-on-primary hover:brightness-95",
  success: "bg-ds-success text-ds-on-primary hover:brightness-95",
  warning: "bg-ds-warning text-ds-on-primary hover:brightness-95",
  danger: "bg-ds-danger text-ds-on-primary hover:brightness-95",
  dark: "bg-ds-surface-black text-ds-on-primary hover:brightness-125",
};

const OUTLINE: Record<AvatarTone, string> = {
  primary: "border border-ds-primary text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
  secondary: "border border-ds-secondary text-ds-secondary hover:bg-ds-secondary hover:text-ds-on-primary",
  info: "border border-ds-info text-ds-info hover:bg-ds-info hover:text-ds-on-primary",
  success: "border border-ds-success text-ds-success hover:bg-ds-success hover:text-ds-on-primary",
  warning: "border border-ds-warning text-ds-warning hover:bg-ds-warning hover:text-ds-on-primary",
  danger: "border border-ds-danger text-ds-danger hover:bg-ds-danger hover:text-ds-on-primary",
  dark: "border border-ds-ink text-ds-ink hover:bg-ds-ink hover:text-ds-on-primary",
};

const SOFT: Record<AvatarTone, string> = {
  primary: "bg-ds-primary/15 text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
  secondary: "bg-ds-secondary/15 text-ds-secondary hover:bg-ds-secondary hover:text-ds-on-primary",
  info: "bg-ds-info/15 text-ds-info hover:bg-ds-info hover:text-ds-on-primary",
  success: "bg-ds-success/15 text-ds-success hover:bg-ds-success hover:text-ds-on-primary",
  warning: "bg-ds-warning/15 text-ds-warning hover:bg-ds-warning hover:text-ds-on-primary",
  danger: "bg-ds-danger/15 text-ds-danger hover:bg-ds-danger hover:text-ds-on-primary",
  dark: "bg-ds-surface-black/15 text-ds-ink hover:bg-ds-surface-black hover:text-ds-on-primary",
};

const LIGHT = "bg-ds-canvas-parchment text-ds-ink hover:text-ds-primary";
const BORDERED = "border border-ds-hairline text-ds-ink hover:border-ds-ink-muted-48 hover:bg-ds-canvas-parchment";

const SIZE: Record<ToneButtonSize, string> = {
  sm: "h-7.5 px-3 text-ds-fine-print",
  md: "h-9.25 px-4 text-ds-caption",
  lg: "h-12 px-5 text-base",
};

const LOOK_CLASS: Record<ToneButtonStyle, (tone: AvatarTone) => string> = {
  solid: (tone) => SOLID[tone],
  outline: (tone) => OUTLINE[tone],
  soft: (tone) => SOFT[tone],
  light: () => LIGHT,
  bordered: () => BORDERED,
};

/** Classes de um botão colorido; reutilizadas por `<a>` que têm aparência de botão. */
export function toneButtonClass({
  tone,
  look = "solid",
  size = "md",
  block = false,
}: Pick<ToneButtonProps, "tone" | "look" | "size" | "block">): string {
  const lookClass = LOOK_CLASS[look](tone);
  return [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-ds-sm font-ds-text font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:pointer-events-none disabled:opacity-50",
    SIZE[size],
    lookClass,
    block ? "w-full" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

/** Botão colorido por tom (danger, secondary, success...) que o `Button` do DS não oferece. */
export function ToneButton({
  tone,
  look = "solid",
  size = "md",
  block = false,
  className,
  type = "button",
  children,
  ...props
}: ToneButtonProps) {
  return (
    <button
      type={type}
      className={[toneButtonClass({ tone, look, size, block }), className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
