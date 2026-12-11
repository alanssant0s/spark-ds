import type { RichText } from "./richText";
import { TONES, TONE_LABEL, type Tone } from "./tones";

/** Cor do link: um tom do tema ou o "Emphasis" (cinza escuro). */
export type LinkTone = Tone | "emphasis";

export type LinkSpec = {
  label: string;
  tone: LinkTone;
  /** Utilitários extras (opacidade, sublinhado), strings completas para o Tailwind. */
  className?: string;
};

export type LinkCard = {
  title: string;
  description: RichText;
  links: readonly LinkSpec[];
};

const toneLinks = (suffix: string, className?: string): LinkSpec[] => [
  ...TONES.map((tone) => ({ label: `${TONE_LABEL[tone]} ${suffix}`, tone, className })),
  { label: `Emphasis ${suffix}`, tone: "emphasis" as const, className },
];

const UNDERLINE = "underline";

export const LINK_CARDS: readonly LinkCard[] = [
  {
    title: "Colored Links",
    description:
      "You can apply different colors to links to match your design and highlight important actions. These links include built-in hover and focus states to improve usability and visual feedback. Lighter-colored links should be used on dark backgrounds to ensure proper contrast and accessibility.",
    links: toneLinks("link"),
  },
  {
    title: "Link Utilities",
    description:
      "Colored link helpers have been updated to work seamlessly with our link utilities. Use these utilities to control link opacity, underline opacity, and underline offset.",
    links: toneLinks("link", UNDERLINE),
  },
  {
    title: "Link Opacity",
    description:
      "You can adjust the transparency of link colors using utility options. Keep in mind that reducing opacity may result in links with insufficient contrast.",
    links: [
      { label: "Link opacity 10", tone: "primary", className: "opacity-10" },
      { label: "Link opacity 25", tone: "primary", className: "opacity-25" },
      { label: "Link opacity 50", tone: "primary", className: "opacity-50" },
      { label: "Link opacity 75", tone: "primary", className: "opacity-75" },
      { label: "Link opacity 100", tone: "primary", className: "opacity-100" },
    ],
  },
  {
    title: "Link Hover Opacity",
    description: "You can even change the opacity level on hover.",
    links: [
      { label: "Link opacity 10", tone: "primary", className: "hover:opacity-10" },
      { label: "Link opacity 25", tone: "primary", className: "hover:opacity-25" },
      { label: "Link opacity 50", tone: "primary", className: "hover:opacity-50" },
      { label: "Link opacity 75", tone: "primary", className: "hover:opacity-75" },
      { label: "Link opacity 100", tone: "primary", className: "hover:opacity-100" },
    ],
  },
  {
    title: "Underline Color",
    description: "Change the underline’s color independent of the link text color.",
    links: [
      { label: "Primary underline", tone: "primary", className: "underline decoration-ds-primary" },
      { label: "Secondary underline", tone: "primary", className: "underline decoration-ds-secondary" },
      { label: "Success underline", tone: "primary", className: "underline decoration-ds-success" },
      { label: "Danger underline", tone: "primary", className: "underline decoration-ds-danger" },
      { label: "Warning underline", tone: "primary", className: "underline decoration-ds-warning" },
      { label: "Info underline", tone: "primary", className: "underline decoration-ds-info" },
      { label: "Light underline", tone: "primary", className: "underline decoration-ds-surface-pearl" },
      { label: "Dark underline", tone: "primary", className: "underline decoration-ds-ink" },
    ],
  },
  {
    title: "Underline Opacity",
    description:
      "Adjust the underline’s transparency to better match your design. Make sure an underline style is applied first so the opacity changes are visible.",
    links: [
      { label: "Underline opacity 0", tone: "primary", className: "underline decoration-ds-primary/0" },
      { label: "Underline opacity 10", tone: "primary", className: "underline decoration-ds-primary/15" },
      { label: "Underline opacity 25", tone: "primary", className: "underline decoration-ds-primary/25" },
      { label: "Underline opacity 50", tone: "primary", className: "underline decoration-ds-primary/50" },
      { label: "Underline opacity 75", tone: "primary", className: "underline decoration-ds-primary/75" },
      { label: "Underline opacity 100", tone: "primary", className: "underline decoration-ds-primary" },
    ],
  },
  {
    title: "Underline Offset",
    description:
      "Change the underline’s opacity to control its visual emphasis. An underline must be applied first so that opacity adjustments can take effect.",
    links: [
      { label: "Default link", tone: "primary" },
      { label: "Offset 1 link", tone: "primary", className: UNDERLINE },
      { label: "Offset 2 link", tone: "primary", className: UNDERLINE },
      { label: "Offset 3 link", tone: "primary", className: UNDERLINE },
    ],
  },
  {
    title: "Hover Variants",
    description:
      "These link styling options also include hover states by default. Feel free to combine different settings to create unique and expressive link styles.",
    links: [{ label: "Underline opacity 0", tone: "primary", className: "hover:underline" }],
  },
];
