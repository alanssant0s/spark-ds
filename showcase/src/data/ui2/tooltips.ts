import type { TooltipSide } from "@ds";
import type { Tone } from "@/screens/ui2/parts/tones";

export type InlineTip = { label: string; tip: string };

/** Parágrafo "Basic": texto corrido com quatro termos que ganham tooltip. */
export const BASIC_SEGMENTS: readonly (string | InlineTip)[] = [
  "Powerful admin features like ",
  { label: "custom dashboards", tip: "Manage your dashboard easily" },
  " and UI components help you build scalable web applications efficiently. This template includes pre-built pages, clean layouts, and reusable code blocks to boost your development workflow. From user management to analytics and settings, everything is modular and developer-friendly. Create modern admin panels with ",
  { label: "responsive design", tip: "Built with TailwindCSS 4" },
  " and seamless UX. Get started quickly with a professional-grade ",
  { label: "UI toolkit", tip: "Tailored for developers" },
  " and supercharge your app with ",
  { label: "powerful components", tip: "Includes charts, tables, forms and more" },
  " and flexible layouts.",
];

export const DISABLED_COPY_PARTS = {
  before: "Elements with the ",
  after:
    " attribute aren’t interactive, meaning users cannot focus, hover, or click them to trigger a tooltip (or popover). As a workaround, you’ll want to trigger the tooltip from a wrapper ",
} as const;

export const DIRECTION_TOOLTIPS: readonly { side: TooltipSide; label: string }[] = [
  { side: "top", label: "Tooltip on top" },
  { side: "bottom", label: "Tooltip on bottom" },
  { side: "left", label: "Tooltip on left" },
  { side: "right", label: "Tooltip on right" },
];

export type ToneTooltip = { tone: Tone; label: string; tip: string };

export const COLOR_TOOLTIPS: readonly ToneTooltip[] = [
  { tone: "primary", label: "Primary tooltip", tip: "This is a primary tooltip with a custom style." },
  { tone: "danger", label: "Danger tooltip", tip: "This is a danger tooltip with a custom warning message." },
  { tone: "info", label: "Info tooltip", tip: "This is a primary tooltip with a custom style." },
  { tone: "success", label: "Success tooltip", tip: "This is a success tooltip to indicate completion." },
  {
    tone: "secondary",
    label: "Secondary tooltip",
    tip: "This is a secondary tooltip that gives additional information.",
  },
  { tone: "warning", label: "Warning tooltip", tip: "This is a warning tooltip to alert you." },
  { tone: "dark", label: "Dark tooltip", tip: "This is a dark tooltip with important information." },
];
