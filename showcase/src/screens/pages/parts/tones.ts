/** Tons semânticos do DS usados nas telas da família `pages`. */
export type Tone = "primary" | "secondary" | "success" | "warning" | "danger" | "info";

export const SOLID_BG: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  info: "bg-ds-info",
};

export const SOFT_BG: Record<Tone, string> = {
  primary: "bg-ds-primary-soft",
  secondary: "bg-ds-secondary-soft",
  success: "bg-ds-success-soft",
  warning: "bg-ds-warning-soft",
  danger: "bg-ds-danger-soft",
  info: "bg-ds-info-soft",
};

export const TEXT_COLOR: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  info: "text-ds-info",
};

/** Ordem em que placeholders (retratos, fotos) ciclam as cores. */
export const TONE_CYCLE: readonly Tone[] = ["primary", "secondary", "success", "warning", "danger", "info"];

export function toneAt(index: number): Tone {
  return TONE_CYCLE[index % TONE_CYCLE.length];
}
