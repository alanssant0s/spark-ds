/** Cores semânticas do Paces. Classes estáticas para o Tailwind enxergar cada uma. */
export type Tone = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "dark";

export const TONES: readonly Tone[] = [
  "primary",
  "secondary",
  "success",
  "info",
  "warning",
  "danger",
  "dark",
];

export const TONE_LABEL: Record<Tone, string> = {
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  info: "Info",
  warning: "Warning",
  danger: "Danger",
  dark: "Dark",
};

/** Fundo sólido. */
export const TONE_BG: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  info: "bg-ds-info",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-tile-1",
};

/** Fundo suave (equivale ao `bg-<tom>/15` do tema). */
export const TONE_SOFT_BG: Record<Tone, string> = {
  primary: "bg-ds-primary-soft",
  secondary: "bg-ds-secondary-soft",
  success: "bg-ds-success-soft",
  info: "bg-ds-info-soft",
  warning: "bg-ds-warning-soft",
  danger: "bg-ds-danger-soft",
  dark: "bg-ds-surface-pearl",
};

export const TONE_TEXT: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  info: "text-ds-info",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  dark: "text-ds-ink",
};

export const TONE_BORDER: Record<Tone, string> = {
  primary: "border-ds-primary",
  secondary: "border-ds-secondary",
  success: "border-ds-success",
  info: "border-ds-info",
  warning: "border-ds-warning",
  danger: "border-ds-danger",
  dark: "border-ds-ink",
};

/** Estado marcado de checkbox/radio/switch nativo. */
export const TONE_CHECKED: Record<Tone, string> = {
  primary: "checked:border-ds-primary checked:bg-ds-primary",
  secondary: "checked:border-ds-secondary checked:bg-ds-secondary",
  success: "checked:border-ds-success checked:bg-ds-success",
  info: "checked:border-ds-info checked:bg-ds-info",
  warning: "checked:border-ds-warning checked:bg-ds-warning",
  danger: "checked:border-ds-danger checked:bg-ds-danger",
  dark: "checked:border-ds-surface-tile-1 checked:bg-ds-surface-tile-1",
};

/** Estado "marcado" do botão de alternância (`peer-checked`). */
export const TONE_PEER_CHECKED: Record<Tone, string> = {
  primary: "peer-checked:bg-ds-primary peer-checked:text-ds-on-primary",
  secondary: "peer-checked:bg-ds-secondary peer-checked:text-ds-on-primary",
  success: "peer-checked:bg-ds-success peer-checked:text-ds-on-primary",
  info: "peer-checked:bg-ds-info peer-checked:text-ds-on-primary",
  warning: "peer-checked:bg-ds-warning peer-checked:text-ds-on-primary",
  danger: "peer-checked:bg-ds-danger peer-checked:text-ds-on-primary",
  dark: "peer-checked:bg-ds-surface-tile-1 peer-checked:text-ds-on-primary",
};

/** Cor do texto sobre o fundo sólido de cada tom. */
export const TONE_ON_SOLID = "text-ds-on-primary";
