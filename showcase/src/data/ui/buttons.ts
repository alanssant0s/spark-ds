import type { RichText } from "./richText";
import { TONES, TONES_WITHOUT_LIGHT, TONES_WITH_DEFAULT, type ButtonTone } from "./tones";

export type ButtonAppearance = "solid" | "outline" | "soft" | "ghost" | "custom";

export type ButtonRounding = "default" | "pill" | "none" | "no-end" | "no-start" | "no-top" | "no-bottom";

export type ButtonSize =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "sm-compact"
  | "md-compact"
  | "xl-compact"
  | "icon"
  | "icon-xs"
  | "icon-xl";

/** Cartão que mostra uma linha de botões, um por tom. */
export type ToneButtonsCard = {
  title: string;
  description: RichText;
  appearance: ButtonAppearance;
  rounding: ButtonRounding;
  tones: readonly ButtonTone[];
};

export const TONE_BUTTON_CARDS: readonly ToneButtonsCard[] = [
  {
    title: "Default Buttons",
    description: [
      "Use the ",
      { code: ".btn" },
      " class on ",
      { code: "<a>" },
      ", ",
      { code: "<button>" },
      ", or ",
      { code: "<input>" },
      " elements to quickly create a styled button.",
    ],
    appearance: "solid",
    rounding: "default",
    tones: TONES_WITH_DEFAULT,
  },
  {
    title: "Button Rounded",
    description: ["Add ", { code: ".rounded-full" }, " to buttons to give them smooth, pill-shaped corners."],
    appearance: "solid",
    rounding: "pill",
    tones: TONES_WITH_DEFAULT,
  },
  {
    title: "Button Outline",
    description: ["Use the ", { code: ".border-*" }, " classes to create buttons with colored borders."],
    appearance: "outline",
    rounding: "default",
    tones: TONES,
  },
  {
    title: "Button Outline Rounded",
    description: [
      "Apply ",
      { code: ".rounded-full" },
      " to outline buttons to give them smooth, pill-shaped corners.",
    ],
    appearance: "outline",
    rounding: "pill",
    tones: TONES,
  },
  {
    title: "Soft Buttons",
    description: ["Use the ", { code: ".bg-*/15" }, " classes to create buttons with soft, tinted background colors."],
    appearance: "soft",
    rounding: "default",
    tones: TONES_WITHOUT_LIGHT,
  },
  {
    title: "Soft Rounded Buttons",
    description: [
      "Combine ",
      { code: ".bg-*/15" },
      " with ",
      { code: ".rounded-full" },
      " to create soft, pill-shaped buttons.",
    ],
    appearance: "soft",
    rounding: "pill",
    tones: TONES_WITHOUT_LIGHT,
  },
  {
    title: "Ghost Buttons",
    description: "Use ghost-style buttons to keep the background transparent and highlight the color on hover.",
    appearance: "ghost",
    rounding: "default",
    tones: TONES_WITHOUT_LIGHT,
  },
  {
    title: "Ghost Rounded Buttons",
    description: [
      "Combine ghost-style buttons with ",
      { code: ".rounded-full" },
      " to create rounded, transparent buttons that highlight on hover.",
    ],
    appearance: "ghost",
    rounding: "pill",
    tones: TONES_WITHOUT_LIGHT,
  },
];

export type GradientButton = { label: string; className: string };

/** Gradientes da paleta Tailwind, como no Spark. Texto claro sobre cores fortes e `ds-ink` sobre as claras. */
export const GRADIENT_BUTTONS: readonly GradientButton[] = [
  { label: "Purple to Blue", className: "bg-linear-to-br from-purple-600 to-blue-500 text-ds-on-primary hover:bg-linear-to-bl" },
  { label: "Cyan to Blue", className: "bg-linear-to-r from-cyan-500 to-blue-500 text-ds-on-primary hover:bg-linear-to-bl" },
  { label: "Green to Blue", className: "bg-linear-to-br from-green-400 to-blue-600 text-ds-on-primary hover:bg-linear-to-bl" },
  { label: "Purple to Pink", className: "bg-linear-to-r from-purple-500 to-pink-500 text-ds-on-primary hover:bg-linear-to-l" },
  { label: "Pink to Orange", className: "bg-linear-to-br from-pink-500 to-orange-400 text-ds-on-primary hover:bg-linear-to-bl" },
  { label: "Teal to Lime", className: "bg-linear-to-r from-teal-200 to-lime-200 text-ds-ink hover:bg-linear-to-l" },
  { label: "Red to Yellow", className: "bg-linear-to-r from-red-200 via-red-300 to-yellow-200 text-ds-ink hover:bg-linear-to-bl" },
];

export type GradientCard = {
  title: string;
  description: RichText;
  rounding: ButtonRounding;
};

export const GRADIENT_CARDS: readonly GradientCard[] = [
  {
    title: "Gradient Buttons",
    description: "Use gradient utility classes to apply smooth color transitions and create stylish gradient buttons.",
    rounding: "default",
  },
  {
    title: "Gradient Rounded Buttons",
    description: [
      "Combine gradient utilities with ",
      { code: ".rounded-full" },
      " to create smooth, pill-shaped buttons with blended color transitions.",
    ],
    rounding: "pill",
  },
];

/** Botões `<input>` da seção "Button Tags": tipo e valor exibido. */
export const INPUT_BUTTONS = [
  { type: "button", value: "Input" },
  { type: "submit", value: "Submit" },
  { type: "reset", value: "Reset" },
] as const;

export const DISABLED_TONES = ["info", "danger", "dark"] as const;

export type IconButtonSpec = {
  ariaLabel: string;
  icon: string;
  tone: ButtonTone;
  appearance?: ButtonAppearance;
  rounding?: ButtonRounding;
  size: ButtonSize;
  /** Classe de tamanho do ícone (`text-lg`, `text-xs`...). */
  iconClassName: string;
  /** Texto ao lado do ícone (botão com rótulo). */
  label?: string;
};

export const ICON_BUTTONS_ROW: readonly IconButtonSpec[] = [
  { ariaLabel: "Star", icon: "tabler:star", tone: "primary", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Leaf", icon: "tabler:leaf", tone: "secondary", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Settings", icon: "tabler:settings", tone: "warning", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Bell", icon: "tabler:bell", tone: "info", appearance: "soft", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Rocket", icon: "tabler:rocket", tone: "secondary", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Plane", icon: "tabler:plane", tone: "dark", appearance: "outline", rounding: "pill", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Microphone", icon: "tabler:microphone", tone: "secondary", appearance: "soft", size: "icon", iconClassName: "text-lg" },
  { ariaLabel: "Stop", icon: "tabler:hand-stop", tone: "light", size: "md", iconClassName: "text-lg", label: "Stop" },
  { ariaLabel: "Boost", icon: "tabler:bolt", tone: "dark", size: "md", iconClassName: "text-lg", label: "Boost" },
  { ariaLabel: "Payment", icon: "tabler:credit-card", tone: "info", appearance: "outline", size: "md", iconClassName: "text-base", label: "Payment" },
  { ariaLabel: "Tools", icon: "tabler:tools", tone: "danger", size: "md", iconClassName: "text-base", label: "Tools" },
];

export const ICON_BUTTONS_SIZED: readonly IconButtonSpec[] = [
  { ariaLabel: "Star", icon: "tabler:star", tone: "secondary", appearance: "outline", size: "icon-xs", iconClassName: "text-xs" },
  { ariaLabel: "Leaf", icon: "tabler:leaf", tone: "primary", size: "icon-xs", iconClassName: "text-xs" },
  { ariaLabel: "Settings", icon: "tabler:settings", tone: "success", rounding: "pill", size: "icon-xs", iconClassName: "text-xs" },
  { ariaLabel: "Bell", icon: "tabler:bell", tone: "secondary", appearance: "outline", size: "icon-xl", iconClassName: "text-xl" },
  { ariaLabel: "Rocket", icon: "tabler:rocket", tone: "primary", rounding: "pill", size: "icon-xl", iconClassName: "text-xl" },
  { ariaLabel: "Share", icon: "tabler:share", tone: "success", rounding: "pill", size: "icon-xl", iconClassName: "text-xl" },
  { ariaLabel: "Star", icon: "tabler:star", tone: "info", size: "icon-xl", iconClassName: "text-xl" },
  { ariaLabel: "Alert", icon: "tabler:alert-octagon", tone: "warning", size: "icon-xl", iconClassName: "text-xl" },
];

export type GroupOrientation = "horizontal" | "vertical";

export type ButtonGroupSpec = {
  labels: readonly string[];
  orientation?: GroupOrientation;
  /** Índice do botão destacado em `primary`. */
  activeIndex?: number;
  /** Último item vira um botão com menu (`Dropdown` / `Button 3`). */
  dropdownLabel?: string;
};

export const HORIZONTAL_GROUPS: readonly (readonly ButtonGroupSpec[])[] = [
  [{ labels: ["Left", "Middle", "Right"] }],
  [
    { labels: ["1", "2", "3", "4"] },
    { labels: ["5", "6", "7"] },
    { labels: ["8"] },
  ],
  [{ labels: ["1", "2", "3"], activeIndex: 1, dropdownLabel: "Dropdown" }],
];

export const VERTICAL_GROUPS: readonly ButtonGroupSpec[] = [
  { labels: ["Top", "Middle", "Bottom"], orientation: "vertical" },
  { labels: ["Button 1", "Button 2"], orientation: "vertical", dropdownLabel: "Button 3" },
];

export const GROUP_MENU_LABELS = ["Dropdown link", "Dropdown link"] as const;
