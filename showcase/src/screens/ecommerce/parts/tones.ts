import type { Tone } from "@/data/ecommerce/types";

/** Texto pequeno do Paces (`text-2xs`, 11px). */
export const TEXT_2XS_CLASS = "text-[11px] leading-normal";

/** Fundo suave + texto do tom (badges, ícones em círculo claro). */
export const TONE_SOFT: Record<Tone, string> = {
  primary: "bg-ds-primary-soft text-ds-primary",
  secondary: "bg-ds-secondary-soft text-ds-secondary",
  success: "bg-ds-success-soft text-ds-success",
  info: "bg-ds-info-soft text-ds-info",
  warning: "bg-ds-warning-soft text-ds-warning",
  danger: "bg-ds-danger-soft text-ds-danger",
};

/** Fundo sólido + texto claro (ícones em círculo cheio, botões). */
export const TONE_SOLID: Record<Tone, string> = {
  primary: "bg-ds-primary text-ds-on-primary",
  secondary: "bg-ds-secondary text-ds-on-primary",
  success: "bg-ds-success text-ds-on-primary",
  info: "bg-ds-info text-ds-on-primary",
  warning: "bg-ds-warning text-ds-on-primary",
  danger: "bg-ds-danger text-ds-on-primary",
};

export const TONE_TEXT: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  info: "text-ds-info",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
};

export const TONE_DOT: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  info: "bg-ds-info",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
};
