import type { RichText } from "./richText";
import type { Tone } from "./tones";

/** Ordem dos swatches do Spark (Info antes de Warning; Dark e Light por último). */
export const SWATCH_TONES: readonly Tone[] = [
  "primary",
  "secondary",
  "success",
  "info",
  "warning",
  "danger",
  "dark",
  "light",
];

export const BORDER_COLORS_TITLE = "Border Colors";

/** Lados com borda no cartão "Additive". */
export type BorderSide = "all" | "top" | "end" | "bottom" | "start";

export const ADDITIVE_SIDES: readonly BorderSide[] = ["all", "top", "end", "bottom", "start"];
export const SUBTRACTIVE_SIDES: readonly (BorderSide | "none")[] = ["none", "top", "end", "bottom", "start"];

/** Cartão "Border Color": o primeiro quadrado repete `primary`, como no Spark. */
export const BORDER_COLOR_TONES: readonly Tone[] = [
  "primary",
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
];

export const BORDER_WIDTHS = [1, 2, 3, 4, 5] as const;
export type BorderWidth = (typeof BORDER_WIDTHS)[number];

export type BorderOpacityStep = { label: string; percent: 100 | 75 | 50 | 25 | 10 };

export const BORDER_OPACITY_STEPS: readonly BorderOpacityStep[] = [
  { label: "This is default accent border", percent: 100 },
  { label: "This is 75% opacity accent border", percent: 75 },
  { label: "This is 50% opacity accent border", percent: 50 },
  { label: "This is 25% opacity accent border", percent: 25 },
  { label: "This is 10% opacity accent border", percent: 10 },
];

export const ADDITIVE_DESCRIPTION: RichText = [
  "Use border utilities to ",
  { bold: "add" },
  " an element’s borders. Choose from all borders or one at a time.",
];
export const BORDER_COLOR_DESCRIPTION = "Change the border color using utilities built on our theme colors.";
export const SUBTRACTIVE_DESCRIPTION =
  "Use border utilities to remove an element’s borders. Choose from all borders or one at a time.";
export const BORDER_OPACITY_DESCRIPTION: RichText = [
  "choose from any of the ",
  { code: ".border-opacity" },
  " utilities:",
];
