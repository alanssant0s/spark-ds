import type { RichText } from "./richText";
import { TONES_WITHOUT_LIGHT, TONES_WITH_DEFAULT, type ButtonTone } from "./tones";

export type BadgeAppearance = "solid" | "outline" | "soft";
export type BadgeShape = "default" | "pill" | "label" | "square" | "circle";

export type BadgeCard = {
  title: string;
  description: RichText;
  appearance: BadgeAppearance;
  shape: BadgeShape;
  tones: readonly ButtonTone[];
  /** `index` mostra 0, 1, 2... em vez do nome do tom (badges quadrados e circulares). */
  content: "label" | "index";
};

const PILL_DESCRIPTION: RichText = [
  "Use the ",
  { code: ".rounded-full" },
  " modifier class to make badges more rounded.",
];

export const BADGE_CARDS: readonly BadgeCard[] = [
  {
    title: "Basic Badges",
    description: ["Use the ", { code: ".badge" }, " & ", { code: ".bg-*" }, " classes to make badges."],
    appearance: "solid",
    shape: "default",
    tones: TONES_WITH_DEFAULT,
    content: "label",
  },
  {
    title: "Basic Pill Badges",
    description: PILL_DESCRIPTION,
    appearance: "solid",
    shape: "pill",
    tones: TONES_WITH_DEFAULT,
    content: "label",
  },
  {
    title: "Outline Badges",
    description: ["Using the ", { code: ".border-*" }, " to quickly create a bordered badges."],
    appearance: "outline",
    shape: "default",
    tones: TONES_WITHOUT_LIGHT,
    content: "label",
  },
  {
    title: "Outline Pill Badges",
    description: PILL_DESCRIPTION,
    appearance: "outline",
    shape: "pill",
    tones: TONES_WITHOUT_LIGHT,
    content: "label",
  },
  {
    title: "Lighten Badges",
    description: [
      "Use the background opacity ",
      { code: ".bg-*/15" },
      " modifier class to make badges lighten.",
    ],
    appearance: "soft",
    shape: "default",
    tones: TONES_WITHOUT_LIGHT,
    content: "label",
  },
  {
    title: "Lighten Pill Badges",
    description: [
      "Use the background opacity ",
      { code: ".bg-*/15" },
      " modifier class to make badges lighten.",
    ],
    appearance: "soft",
    shape: "pill",
    tones: TONES_WITHOUT_LIGHT,
    content: "label",
  },
  {
    title: "Label Badges",
    description: ["Using the ", { code: ".badge-label" }, " to quickly create a square based badges."],
    appearance: "solid",
    shape: "label",
    tones: TONES_WITH_DEFAULT,
    content: "label",
  },
  {
    title: "Square Badges",
    description: ["Using the ", { code: ".size-*" }, " to quickly create a square based badges."],
    appearance: "solid",
    shape: "square",
    tones: TONES_WITH_DEFAULT,
    content: "index",
  },
  {
    title: "Circle Badges",
    description: ["Using the ", { code: ".rounded-full" }, " to quickly create a circle based badges."],
    appearance: "solid",
    shape: "circle",
    tones: TONES_WITH_DEFAULT,
    content: "index",
  },
];

export const POSITIONED_DESCRIPTION: RichText = [
  "Use utilities to modify a ",
  { code: ".badge" },
  " and position it in the corner of a link or button.",
];
