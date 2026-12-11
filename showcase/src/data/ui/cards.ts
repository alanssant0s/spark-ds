import type { Tone } from "./tones";

export const QUICK_TEXT =
  "Some quick example text to build on the card title and make up the bulk of the card's content. Some quick example text to build on the card title and make up.";

export const SUPPORT_TEXT = "With supporting text below as a natural lead-in to additional content.";

export const LAST_UPDATED = "Last updated 3 mins ago";

export type CardSurface = "default" | "primary" | "success" | "info";

export type BasicCardSpec = {
  title?: string;
  surface: CardSurface;
};

export const BASIC_CARDS: readonly BasicCardSpec[] = [
  { surface: "default" },
  { title: "Basic Card with Title", surface: "default" },
  { title: "Card with Background Color", surface: "primary" },
  { title: "Card with Background Gradient", surface: "success" },
];

export type BorderedCardSpec = {
  title: string;
  /** Classes de borda do cartão (strings completas). */
  borderClassName: string;
  /** Título colorido (`text-primary`) ou padrão. */
  titleTone?: Tone;
  buttonTone: Tone;
  titleSpacing: "tight" | "loose";
};

export const BORDERED_CARDS: readonly BorderedCardSpec[] = [
  { title: "Card with Colored Border", borderClassName: "border border-ds-primary", buttonTone: "primary", titleSpacing: "tight" },
  { title: "Card with Simple Border", borderClassName: "border border-dashed border-ds-primary", titleTone: "primary", buttonTone: "primary", titleSpacing: "loose" },
  { title: "Card with Double Border", borderClassName: "border-2 border-ds-primary", titleTone: "primary", buttonTone: "primary", titleSpacing: "loose" },
  { title: "Card with Double Border", borderClassName: "border-s-3 border-ds-ink", titleTone: "dark", buttonTone: "dark", titleSpacing: "loose" },
  { title: "Card with Colored Border", borderClassName: "border-s-3 border-ds-primary", titleTone: "primary", buttonTone: "primary", titleSpacing: "loose" },
  { title: "Card with Colored Border", borderClassName: "border-s-3 border-ds-info", buttonTone: "info", titleSpacing: "tight" },
];

export const HORIZONTAL_TEXT =
  "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.";

export type StretchedCardSpec = {
  /** Mostra botão (true) ou parágrafo (false) abaixo do título. */
  withButton: boolean;
};

export const STRETCHED_TEXT = "Some quick example text to build on the card up the bulk of the card's content.";

export const STRETCHED_CARDS: readonly StretchedCardSpec[] = [
  { withButton: true },
  { withButton: false },
  { withButton: true },
  { withButton: false },
];

export type GroupCardSpec = { text: string };

export const GROUP_CARDS: readonly GroupCardSpec[] = [
  { text: HORIZONTAL_TEXT },
  { text: "This card has supporting text below as a natural lead-in to additional content." },
  {
    text: "This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.",
  },
];

export const CODE_SNIPPET = `<nav aria-label="breadcrumb">
  <ol class="breadcrumb bg-light bg-opacity-50 p-2 mb-2">
    <li class="breadcrumb-item active" aria-current="page">Home</li>
  </ol>
</nav>`;

export const NAV_TABS = ["Active", "Link", "Disabled"] as const;
