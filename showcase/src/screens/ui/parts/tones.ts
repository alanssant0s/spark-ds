import type { ButtonTone, Tone } from "../../../data/ui/tones";

/**
 * Classes de cada tom do Spark mapeadas para tokens `ds-*`.
 * Strings completas (não montadas) para o Tailwind enxergar cada utilitário.
 * `dark` usa `ds-ink` e `light` usa `ds-surface-pearl`, como o tema.
 */

/** Fundo cheio + texto legível. */
export const toneSolid: Record<ButtonTone, string> = {
  default: "border-ds-hairline bg-ds-canvas text-ds-ink",
  primary: "border-transparent bg-ds-primary text-ds-on-primary",
  secondary: "border-transparent bg-ds-secondary text-ds-on-primary",
  success: "border-transparent bg-ds-success text-ds-on-primary",
  danger: "border-transparent bg-ds-danger text-ds-on-primary",
  warning: "border-transparent bg-ds-warning text-ds-on-primary",
  info: "border-transparent bg-ds-info text-ds-on-primary",
  light: "border-transparent bg-ds-surface-pearl text-ds-ink",
  dark: "border-transparent bg-ds-ink text-ds-on-primary",
};

/** `light` com texto `text-default-700` (cinza), como nos botões de dropdown do Spark. */
export const LIGHT_SOLID_MUTED_TEXT = "border-transparent bg-ds-surface-pearl text-ds-ink-muted-80";

/** Hover do estilo sólido. */
export const toneSolidHover: Record<ButtonTone, string> = {
  default: "hover:bg-ds-surface-pearl",
  primary: "hover:brightness-90",
  secondary: "hover:brightness-90",
  success: "hover:brightness-90",
  danger: "hover:brightness-90",
  warning: "hover:brightness-90",
  info: "hover:brightness-90",
  light: "hover:brightness-95",
  dark: "hover:brightness-125",
};

/** Fundo translúcido (`bg-*\/15`) + texto na cor do tom. */
export const toneSoft: Record<Tone, string> = {
  primary: "border-transparent bg-ds-primary/15 text-ds-primary",
  secondary: "border-transparent bg-ds-secondary/15 text-ds-secondary",
  success: "border-transparent bg-ds-success/15 text-ds-success",
  danger: "border-transparent bg-ds-danger/15 text-ds-danger",
  warning: "border-transparent bg-ds-warning/15 text-ds-warning",
  info: "border-transparent bg-ds-info/15 text-ds-info",
  light: "border-transparent bg-ds-surface-pearl/40 text-ds-ink",
  dark: "border-transparent bg-ds-ink/15 text-ds-ink",
};

/** Preenche com a cor cheia no hover (soft, outline e ghost). */
export const toneHoverFill: Record<Tone, string> = {
  primary: "hover:bg-ds-primary hover:text-ds-on-primary",
  secondary: "hover:bg-ds-secondary hover:text-ds-on-primary",
  success: "hover:bg-ds-success hover:text-ds-on-primary",
  danger: "hover:bg-ds-danger hover:text-ds-on-primary",
  warning: "hover:bg-ds-warning hover:text-ds-on-primary",
  info: "hover:bg-ds-info hover:text-ds-on-primary",
  light: "hover:bg-ds-surface-pearl hover:text-ds-ink",
  dark: "hover:bg-ds-ink hover:text-ds-on-primary",
};

/** Só borda e texto na cor do tom. */
export const toneOutline: Record<Tone, string> = {
  primary: "border-ds-primary text-ds-primary",
  secondary: "border-ds-secondary text-ds-secondary",
  success: "border-ds-success text-ds-success",
  danger: "border-ds-danger text-ds-danger",
  warning: "border-ds-warning text-ds-warning",
  info: "border-ds-info text-ds-info",
  light: "border-ds-surface-pearl text-ds-ink",
  dark: "border-ds-ink text-ds-ink",
};

/** Sem fundo nem borda, só o texto colorido. */
export const toneGhost: Record<Tone, string> = {
  primary: "border-transparent text-ds-primary",
  secondary: "border-transparent text-ds-secondary",
  success: "border-transparent text-ds-success",
  danger: "border-transparent text-ds-danger",
  warning: "border-transparent text-ds-warning",
  info: "border-transparent text-ds-info",
  light: "border-transparent text-ds-ink",
  dark: "border-transparent text-ds-ink",
};

/** Cor de texto de links e ícones. */
export const toneText: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  danger: "text-ds-danger",
  warning: "text-ds-warning",
  info: "text-ds-info",
  light: "text-ds-surface-pearl",
  dark: "text-ds-ink",
};

/** Cor de borda cheia. */
export const toneBorder: Record<Tone, string> = {
  primary: "border-ds-primary",
  secondary: "border-ds-secondary",
  success: "border-ds-success",
  danger: "border-ds-danger",
  warning: "border-ds-warning",
  info: "border-ds-info",
  light: "border-ds-surface-pearl",
  dark: "border-ds-ink",
};

/** Cor de borda a 15% de opacidade. */
export const toneBorderSoft: Record<Tone, string> = {
  primary: "border-ds-primary/15",
  secondary: "border-ds-secondary/15",
  success: "border-ds-success/15",
  danger: "border-ds-danger/15",
  warning: "border-ds-warning/15",
  info: "border-ds-info/15",
  light: "border-ds-surface-pearl/15",
  dark: "border-ds-ink/15",
};

/** Cor de sublinhado. */
export const toneDecoration: Record<Tone, string> = {
  primary: "decoration-ds-primary",
  secondary: "decoration-ds-secondary",
  success: "decoration-ds-success",
  danger: "decoration-ds-danger",
  warning: "decoration-ds-warning",
  info: "decoration-ds-info",
  light: "decoration-ds-surface-pearl",
  dark: "decoration-ds-ink",
};
