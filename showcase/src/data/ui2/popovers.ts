import type { PopoverPlacement } from "@ds";
import type { Tone } from "@/screens/ui2/parts/tones";

export type PopoverExample = {
  label: string;
  title: string;
  body: string;
  placement: PopoverPlacement;
  /** Cor do botão (e do popover, nos exemplos coloridos). */
  tone: Tone;
};

export const SUPPORT_POPOVER: PopoverExample = {
  label: "Get Support Info",
  title: "Need Help?",
  body: "Click here to get support from our team. We're here 24/7 to assist you.",
  placement: "right",
  tone: "info",
};

export const HOVER_POPOVER: PopoverExample = {
  label: "Please Hover Me",
  title: "Exciting Features!",
  body: "Discover features you didn’t know existed. Hover to explore more!",
  placement: "right",
  tone: "dark",
};

export const TIPS_POPOVER: PopoverExample = {
  label: "Show Tips",
  title: "Quick Tips",
  body: "Get quick tips and tricks to improve your workflow instantly.",
  placement: "right",
  tone: "primary",
};

export const CUSTOM_POPOVERS: readonly PopoverExample[] = (
  [
    ["primary", "Primary", "a primary-themed"],
    ["success", "Success", "a success-themed"],
    ["danger", "Danger", "a danger-themed"],
    ["info", "Info", "an info-themed"],
    ["dark", "Dark", "a dark-themed"],
    ["secondary", "Secondary", "a secondary-themed"],
  ] as const
).map(([tone, name, article]) => ({
  label: `${name} Popover`,
  title: `${name} Popover`,
  body: `This is ${article} popover styled using CSS variables.`,
  placement: "right" as const,
  tone,
}));

export const DIRECTION_POPOVERS: readonly PopoverExample[] = [
  {
    label: "Popover on top",
    title: "Top Popover",
    body: "This popover appears above the button. Great for tips or info.",
    placement: "top",
    tone: "primary",
  },
  {
    label: "Popover on bottom",
    title: "Bottom Popover",
    body: "This popover shows below. Perfect for additional details.",
    placement: "bottom",
    tone: "primary",
  },
  {
    label: "Popover on right",
    title: "Right Popover",
    body: "Slide in from the right to provide quick insights.",
    placement: "right",
    tone: "primary",
  },
  {
    label: "Popover on left",
    title: "Left Popover",
    body: "Appears on the left side. Great for tooltips or notes.",
    placement: "left",
    tone: "primary",
  },
];

export const DISABLED_POPOVER_BODY = "This button is disabled, but the popover still works.";
