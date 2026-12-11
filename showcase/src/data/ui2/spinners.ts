import type { Tone } from "@/screens/ui2/parts/tones";

export const SPINNER_COLOR_TONES: readonly Tone[] = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
];

/** Spinner "grow" colorido: oito tons do tema + cinza e roxo extras. */
export type GrowSwatch = { key: string; className: string };

export const GROW_SWATCHES: readonly GrowSwatch[] = [
  { key: "primary", className: "bg-ds-primary" },
  { key: "secondary", className: "bg-ds-secondary" },
  { key: "success", className: "bg-ds-success" },
  { key: "danger", className: "bg-ds-danger" },
  { key: "warning", className: "bg-ds-warning" },
  { key: "info", className: "bg-ds-info" },
  { key: "neutral", className: "bg-ds-hairline" },
  { key: "dark", className: "bg-ds-surface-tile-3" },
  { key: "accent", className: "bg-ds-secondary/60" },
];

export type SpinnerSizePair = {
  key: string;
  ringSize: string;
  ringBorder: string;
  ringTone: Tone;
  growSize: string;
  growClassName: string;
};

export const SPINNER_SIZE_PAIRS: readonly SpinnerSizePair[] = [
  { key: "xl", ringSize: "size-11", ringBorder: "border-3", ringTone: "primary", growSize: "size-11", growClassName: "bg-ds-secondary" },
  { key: "lg", ringSize: "size-9", ringBorder: "border-3", ringTone: "primary", growSize: "size-7", growClassName: "bg-ds-secondary" },
  { key: "md", ringSize: "size-7", ringBorder: "border-3", ringTone: "primary", growSize: "size-6", growClassName: "bg-ds-secondary" },
  { key: "sm", ringSize: "size-4", ringBorder: "border-2", ringTone: "dark", growSize: "size-4", growClassName: "bg-ds-surface-tile-3" },
];

/** Variações de botão com spinner (ícone, ícone redondo, texto e texto + rótulo). */
export type SpinnerButtonVariant = { key: string; shape: "icon" | "icon-round" | "plain" | "labelled"; label?: string };

export const SPINNER_BUTTON_VARIANTS: readonly SpinnerButtonVariant[] = [
  { key: "icon", shape: "icon" },
  { key: "icon-round", shape: "icon-round" },
  { key: "plain", shape: "plain" },
  { key: "labelled", shape: "labelled" },
];

export const BORDER_LABEL = "Loading..";
export const GROW_LABEL = "Loading...";
