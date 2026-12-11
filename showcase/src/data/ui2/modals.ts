export const MODAL_INTRO_HEADING = "Text in a modal";
export const MODAL_INTRO_TEXT = "Duis mollis, est non commodo luctus, nisi erat porttitor ligula.";
export const MODAL_OVERFLOW_HEADING = "Overflowing text to show scroll behavior";

export const MODAL_OVERFLOW_PARAGRAPHS: readonly string[] = [
  "Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.",
  "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
  "Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.",
];

/** O modal rolável repete os 3 parágrafos até passar da altura da caixa. */
export const SCROLLABLE_REPEATS = 6;

export const MODAL_PLACEHOLDER_BODY = "...";

export type FullscreenBelow = "sm" | "md" | "lg" | "xl" | "xxl";

export const FULLSCREEN_BELOW_VARIANTS: readonly { breakpoint: FullscreenBelow; button: string; title: string }[] = [
  { breakpoint: "sm", button: "Full Screen Below sm", title: "Full screen below sm" },
  { breakpoint: "md", button: "Full Screen Below md", title: "Full Screen Below md" },
  { breakpoint: "lg", button: "Full Screen Below lg", title: "Full Screen Below lg" },
  { breakpoint: "xl", button: "Full Screen Below xl", title: "Full Screen Below xl" },
  { breakpoint: "xxl", button: "Full Screen Below xxl", title: "Full Screen Below xxl" },
];
