import type { Tone } from "@/screens/ui2/parts/tones";

export type ProgressItem = {
  tone: Tone;
  /** Largura da barra em % (0–100). */
  value: number;
};

export const PROGRESS_COPY = {
  examples: "A progress bar can be used to show a user how far along he/she is in a process.",
  height:
    "Different height classes are used to create progress bars of various sizes. Adjust the height or width values to customize their appearance.",
  multiple: "Include multiple progress bars in a progress component if you need.",
  backgrounds: "Use background utility classes to change the appearance of individual progress bars.",
} as const;

export const EXAMPLE_VALUES: readonly number[] = [0, 25, 50, 75, 100];

/** Altura (classe Tailwind) + tom + valor de cada barra de "Height". */
export const HEIGHT_PROGRESS: readonly (ProgressItem & { height: string })[] = [
  { height: "h-px", tone: "danger", value: 25 },
  { height: "h-0.75", tone: "primary", value: 25 },
  { height: "h-1.25", tone: "success", value: 25 },
  { height: "h-2", tone: "info", value: 50 },
  { height: "h-3", tone: "warning", value: 75 },
  { height: "h-3.75", tone: "success", value: 38 },
];

export const MULTIPLE_PROGRESS: readonly ProgressItem[] = [
  { tone: "primary", value: 15 },
  { tone: "success", value: 30 },
  { tone: "info", value: 20 },
];

export const BACKGROUND_PROGRESS: readonly ProgressItem[] = [
  { tone: "primary", value: 25 },
  { tone: "info", value: 50 },
  { tone: "warning", value: 75 },
  { tone: "danger", value: 100 },
  { tone: "dark", value: 65 },
  { tone: "secondary", value: 50 },
];

export const STRIPED_PROGRESS: readonly ProgressItem[] = [
  { tone: "primary", value: 10 },
  { tone: "success", value: 25 },
  { tone: "info", value: 50 },
  { tone: "warning", value: 75 },
  { tone: "danger", value: 100 },
];

export const ANIMATED_STRIPES_VALUE = 75;

export const LONG_LABEL = "Long label text for the progress bar, set to a dark color";

export type ProgressStep = { label: string; reached: boolean; connectorReached?: boolean; last?: boolean };

export const PROGRESS_STEPS: readonly ProgressStep[] = [
  { label: "1", reached: true, connectorReached: true },
  { label: "2", reached: true, connectorReached: false },
  { label: "3", reached: false, last: true },
];
