import type { Tone } from "@/screens/ui2/parts/tones";

/** Texto introdutório de cada cartão da página (idêntico ao Paces). */
export const PLACEHOLDER_COPY = {
  intro:
    "In the example below, we take a typical card component and recreate it with placeholders applied to create a “loading card”. Size and proportions are the same between the two.",
  color:
    "By default, the placeholder uses color. This can be overriden with a custom color or utility class.",
  width: "You can change the width through grid column classes, width utilities, or inline styles.",
  sizing:
    "The size of .placeholders are based on the typographic style of the parent element. Customize them with sizing modifiers: .placeholder-lg, .placeholder-sm, or .placeholder-xs.",
  howItWorks:
    "Create placeholders with the .placeholder class and a grid column class to set the width . They can replace the text inside an element or as be added as a modifier class to an existing component.",
} as const;

export const CARD_SAMPLE_TEXT =
  "Some quick example text to build on the card title and make up the bulk of the card's content.";

/** Barras do cartão "carregando": coluna do grid de 12 + largura. */
export const LOADING_TEXT_SPANS: readonly string[] = [
  "col-span-7",
  "col-span-4",
  "col-span-4",
  "col-span-6",
  "col-span-3",
];

/** Tons da lista "Color" (a primeira barra é a cor padrão). */
export const COLOR_PLACEHOLDER_TONES: readonly (Tone | null)[] = [
  null,
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
];

export const WIDTH_PLACEHOLDER_SPANS: readonly string[] = ["col-span-6", "col-span-9", "col-span-4", "col-span-1"];

/** Alturas das quatro barras de "Sizing" (lg, padrão, sm, xs). */
export const SIZING_PLACEHOLDER_HEIGHTS: readonly string[] = ["h-4", "h-3.5", "h-2.75", "h-2"];
