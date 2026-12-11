import type { Tone } from "@/data/dashboards/types";

export type { Tone };

/** Classes literais (o Tailwind precisa enxergá-las inteiras). */
export const SOFT_BG: Record<Tone, string> = {
  primary: "bg-ds-primary/15 text-ds-primary",
  secondary: "bg-ds-secondary/15 text-ds-secondary",
  success: "bg-ds-success/15 text-ds-success",
  warning: "bg-ds-warning/15 text-ds-warning",
  danger: "bg-ds-danger/15 text-ds-danger",
  info: "bg-ds-info/15 text-ds-info",
  dark: "bg-ds-ink/10 text-ds-ink",
};

export const SOLID_BG: Record<Tone, string> = {
  primary: "bg-ds-primary text-white",
  secondary: "bg-ds-secondary text-white",
  success: "bg-ds-success text-white",
  warning: "bg-ds-warning text-white",
  danger: "bg-ds-danger text-white",
  info: "bg-ds-info text-white",
  dark: "bg-ds-ink text-white",
};

/** Faixa translúcida (10%) usada atrás de barras de progresso e linhas de ranking. */
export const TINT_10: Record<Tone, string> = {
  primary: "bg-ds-primary/10",
  secondary: "bg-ds-secondary/10",
  success: "bg-ds-success/10",
  warning: "bg-ds-warning/10",
  danger: "bg-ds-danger/10",
  info: "bg-ds-info/10",
  dark: "bg-ds-ink/10",
};

export const TINT_20: Record<Tone, string> = {
  primary: "bg-ds-primary/20",
  secondary: "bg-ds-secondary/20",
  success: "bg-ds-success/20",
  warning: "bg-ds-warning/20",
  danger: "bg-ds-danger/20",
  info: "bg-ds-info/20",
  dark: "bg-ds-ink/20",
};

export const FILL_BG: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  info: "bg-ds-info",
  dark: "bg-ds-ink",
};

export const TEXT_TONE: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  info: "text-ds-info",
  dark: "text-ds-ink",
};

/** Degradê vertical sutil sobre a cor do tom (banners promocionais). */
export const GRADIENT_BG: Record<Tone, string> = {
  primary: "bg-linear-to-b from-ds-primary to-ds-primary/85",
  secondary: "bg-linear-to-b from-ds-secondary to-ds-secondary/85",
  success: "bg-linear-to-b from-ds-success to-ds-success/85",
  warning: "bg-linear-to-b from-ds-warning to-ds-warning/85",
  danger: "bg-linear-to-b from-ds-danger to-ds-danger/85",
  info: "bg-linear-to-b from-ds-info to-ds-info/85",
  dark: "bg-linear-to-b from-ds-ink to-ds-ink/85",
};
