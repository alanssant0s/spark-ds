/** Cores contextuais do Paces (`primary`, `secondary`, ... `dark`) mapeadas para tokens `ds-*`. */
export type Tone = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark";

/** Ordem em que o Paces lista as cores nos exemplos. */
export const TONES: readonly Tone[] = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
];

export const TONE_LABEL: Record<Tone, string> = {
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  danger: "Danger",
  warning: "Warning",
  info: "Info",
  light: "Light",
  dark: "Dark",
};

/** Fundo sólido com texto contrastante (`bg-primary text-white`). */
export const toneSolid: Record<Tone, string> = {
  primary: "bg-ds-primary text-ds-on-primary",
  secondary: "bg-ds-secondary text-ds-on-primary",
  success: "bg-ds-success text-ds-on-primary",
  danger: "bg-ds-danger text-ds-on-primary",
  warning: "bg-ds-warning text-ds-on-primary",
  info: "bg-ds-info text-ds-on-primary",
  light: "bg-ds-surface-pearl text-ds-ink",
  dark: "bg-ds-surface-tile-3 text-ds-on-primary",
};

/** Só o fundo (barras de progresso, spinners, placeholders). */
export const toneBg: Record<Tone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  danger: "bg-ds-danger",
  warning: "bg-ds-warning",
  info: "bg-ds-info",
  light: "bg-ds-surface-pearl",
  dark: "bg-ds-surface-tile-3",
};

/** Fundo a 60% (placeholders coloridos). */
export const toneBgSoft60: Record<Tone, string> = {
  primary: "bg-ds-primary/60",
  secondary: "bg-ds-secondary/60",
  success: "bg-ds-success/60",
  danger: "bg-ds-danger/60",
  warning: "bg-ds-warning/60",
  info: "bg-ds-info/60",
  light: "bg-ds-surface-pearl/60",
  dark: "bg-ds-surface-tile-3/60",
};

/** Cor do arco de um spinner de borda. */
export const toneBorder: Record<Tone, string> = {
  primary: "border-ds-primary!",
  secondary: "border-ds-secondary!",
  success: "border-ds-success!",
  danger: "border-ds-danger!",
  warning: "border-ds-warning!",
  info: "border-ds-info!",
  light: "border-ds-surface-pearl!",
  dark: "border-ds-surface-tile-3!",
};

export const toneText: Record<Tone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  danger: "text-ds-danger",
  warning: "text-ds-warning",
  info: "text-ds-info",
  light: "text-ds-ink-muted-48",
  dark: "text-ds-surface-tile-3",
};

/** Fundo a 15% + borda + texto da mesma cor (list-group contextual). */
export const toneSoftSurface: Record<Tone, string> = {
  primary: "border-ds-primary bg-ds-primary/15 text-ds-primary",
  secondary: "border-ds-secondary bg-ds-secondary/15 text-ds-secondary",
  success: "border-ds-success bg-ds-success/15 text-ds-success",
  danger: "border-ds-danger bg-ds-danger/15 text-ds-danger",
  warning: "border-ds-warning bg-ds-warning/15 text-ds-warning",
  info: "border-ds-info bg-ds-info/15 text-ds-info",
  light: "border-ds-surface-pearl bg-ds-surface-pearl/15 text-ds-ink-muted-48",
  dark: "border-ds-surface-tile-3 bg-ds-surface-tile-3/15 text-ds-surface-tile-3",
};

/** Hover a 40% para a variante com link do list-group contextual. */
export const toneHoverSoft40: Record<Tone, string> = {
  primary: "hover:bg-ds-primary/40",
  secondary: "hover:bg-ds-secondary/40",
  success: "hover:bg-ds-success/40",
  danger: "hover:bg-ds-danger/40",
  warning: "hover:bg-ds-warning/40",
  info: "hover:bg-ds-info/40",
  light: "hover:bg-ds-surface-pearl/40",
  dark: "hover:bg-ds-surface-tile-3/40",
};

/**
 * Sobrescreve o `Button` primário do DS para as demais cores do Paces.
 * `!` (important) porque o `Button` não faz merge de classes conflitantes.
 */
export const toneButton: Record<Tone, string> = {
  primary: "",
  secondary: "bg-ds-secondary! hover:bg-ds-secondary/90!",
  success: "bg-ds-success! hover:bg-ds-success/90!",
  danger: "bg-ds-danger! hover:bg-ds-danger/90!",
  warning: "bg-ds-warning! hover:bg-ds-warning/90!",
  info: "bg-ds-info! hover:bg-ds-info/90!",
  light: "bg-ds-surface-pearl! text-ds-ink! hover:text-ds-primary!",
  dark: "bg-ds-surface-tile-3! hover:bg-ds-surface-tile-3/90!",
};

/** Fundo do tooltip/popover colorido (também com `!` sobre o estilo escuro padrão do DS). */
export const toneFloating: Record<Tone, string> = {
  primary: "bg-ds-primary! border-ds-primary!",
  secondary: "bg-ds-secondary! border-ds-secondary!",
  success: "bg-ds-success! border-ds-success!",
  danger: "bg-ds-danger! border-ds-danger!",
  warning: "bg-ds-warning! border-ds-warning!",
  info: "bg-ds-info! border-ds-info!",
  light: "bg-ds-surface-pearl! border-ds-surface-pearl!",
  dark: "bg-ds-surface-tile-3! border-ds-surface-tile-3!",
};

/** Fundo a 10% com texto da própria cor (paginação "soft"). */
export const toneSoft10: Record<Tone, string> = {
  primary: "bg-ds-primary/10 text-ds-primary",
  secondary: "bg-ds-secondary/10 text-ds-secondary",
  success: "bg-ds-success/10 text-ds-success",
  danger: "bg-ds-danger/10 text-ds-danger",
  warning: "bg-ds-warning/10 text-ds-warning",
  info: "bg-ds-info/10 text-ds-info",
  light: "bg-ds-surface-pearl/10 text-ds-ink-muted-48",
  dark: "bg-ds-surface-tile-3/10 text-ds-surface-tile-3",
};

export const toneHoverText: Record<Tone, string> = {
  primary: "hover:text-ds-primary",
  secondary: "hover:text-ds-secondary",
  success: "hover:text-ds-success",
  danger: "hover:text-ds-danger",
  warning: "hover:text-ds-warning",
  info: "hover:text-ds-info",
  light: "hover:text-ds-ink-muted-48",
  dark: "hover:text-ds-surface-tile-3",
};

/** Cor da borda (spinner em anel). */
export const toneBorderColor: Record<Tone, string> = {
  primary: "border-ds-primary",
  secondary: "border-ds-secondary",
  success: "border-ds-success",
  danger: "border-ds-danger",
  warning: "border-ds-warning",
  info: "border-ds-info",
  light: "border-ds-surface-pearl",
  dark: "border-ds-surface-tile-3",
};
