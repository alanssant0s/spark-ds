/** Cores semânticas do Paces usadas pelos catálogos de Base UI. */
export const TONES = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
] as const;

export type Tone = (typeof TONES)[number];

/** Tom neutro com borda, usado só pelos botões e badges "Default". */
export type ButtonTone = Tone | "default";

export const TONE_LABEL: Record<ButtonTone, string> = {
  default: "Default",
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  danger: "Danger",
  warning: "Warning",
  info: "Info",
  light: "Light",
  dark: "Dark",
};

/** Default + os 8 tons (cartões "solid" do Paces). */
export const TONES_WITH_DEFAULT: readonly ButtonTone[] = ["default", ...TONES];

/** Tons sem `light` (cartões soft / ghost / lighten do Paces). */
export const TONES_WITHOUT_LIGHT: readonly Tone[] = TONES.filter((tone) => tone !== "light");
