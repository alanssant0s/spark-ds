import type { Tone } from "@/data/crm/types";

/** Classes literais (o Tailwind precisa ver cada uma no código-fonte). */

/** Fundo suave + texto colorido: `bg-primary/15 text-primary` do Paces. */
export const TONE_SOFT: Record<Tone, string> = {
  primary: "bg-ds-primary/15 text-ds-primary",
  secondary: "bg-ds-secondary/15 text-ds-secondary",
  success: "bg-ds-success/15 text-ds-success",
  info: "bg-ds-info/15 text-ds-info",
  warning: "bg-ds-warning/15 text-ds-warning",
  danger: "bg-ds-danger/15 text-ds-danger",
  dark: "bg-ds-surface-tile-3/15 text-ds-surface-tile-3",
  neutral: "bg-ds-surface-pearl text-ds-ink",
};

/** Tags: `bg-primary/10 text-primary` (o neutro é `bg-light` com texto padrão). */
export const TONE_TINT: Record<Tone, string> = {
  primary: "bg-ds-primary/10 text-ds-primary",
  secondary: "bg-ds-secondary/10 text-ds-secondary",
  success: "bg-ds-success/10 text-ds-success",
  info: "bg-ds-info/10 text-ds-info",
  warning: "bg-ds-warning/10 text-ds-warning",
  danger: "bg-ds-danger/10 text-ds-danger",
  dark: "bg-ds-surface-tile-3/10 text-ds-surface-tile-3",
  neutral: "bg-ds-surface-pearl text-ds-ink",
};

/** Fundo sólido + texto claro: `bg-success text-white`. */
export const TONE_SOLID: Record<Tone, string> = {
  primary: "bg-ds-primary text-white",
  secondary: "bg-ds-secondary text-white",
  success: "bg-ds-success text-white",
  info: "bg-ds-info text-white",
  warning: "bg-ds-warning text-white",
  danger: "bg-ds-danger text-white",
  dark: "bg-ds-surface-tile-3 text-white",
  neutral: "bg-ds-ink text-white",
};

export const TONE_TEXT: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  info: "text-ds-info",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  dark: "text-ds-surface-tile-3",
  neutral: "text-ds-ink-muted-48",
};

/** Trilho claro de barras de progresso. */
export const TONE_TRACK: Record<Tone, string> = {
  primary: "bg-ds-primary/15",
  secondary: "bg-ds-secondary/15",
  success: "bg-ds-success/15",
  info: "bg-ds-info/15",
  warning: "bg-ds-warning/15",
  danger: "bg-ds-danger/15",
  dark: "bg-ds-surface-tile-3/15",
  neutral: "bg-ds-canvas-parchment",
};

/** Botão com contorno que preenche no hover (`btn border-primary text-primary hover:bg-primary hover:text-white`). */
export const TONE_OUTLINE: Record<Tone, string> = {
  primary: "border-ds-primary text-ds-primary hover:bg-ds-primary hover:text-white",
  secondary: "border-ds-secondary text-ds-secondary hover:bg-ds-secondary hover:text-white",
  success: "border-ds-success text-ds-success hover:bg-ds-success hover:text-white",
  info: "border-ds-info text-ds-info hover:bg-ds-info hover:text-white",
  warning: "border-ds-warning text-ds-warning hover:bg-ds-warning hover:text-white",
  danger: "border-ds-danger text-ds-danger hover:bg-ds-danger hover:text-white",
  dark: "border-ds-surface-tile-3 text-ds-surface-tile-3 hover:bg-ds-surface-tile-3 hover:text-white",
  neutral: "border-ds-ink text-ds-ink hover:bg-ds-ink hover:text-white",
};

/** Fundo do bloco de coluna do kanban (`bg-warning/10`). */
export const TONE_WASH: Record<Tone, string> = {
  primary: "bg-ds-primary/10",
  secondary: "bg-ds-secondary/10",
  success: "bg-ds-success/10",
  info: "bg-ds-info/10",
  warning: "bg-ds-warning/10",
  danger: "bg-ds-danger/10",
  dark: "bg-ds-surface-tile-3/10",
  neutral: "bg-ds-canvas-parchment",
};
