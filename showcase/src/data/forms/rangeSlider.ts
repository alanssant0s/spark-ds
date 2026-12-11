import type { SliderScale } from "@/screens/forms/parts/slider/sliderMath";
import type { Tone } from "@/screens/forms/parts/tones";

export const RANGE_SLIDER_INTRO =
  "noUiSlider is a lightweight, ARIA-accessible JavaScript range slider with multi-touch and keyboard support. It is fully GPU animated: no reflows, so it is fast; even on older devices. It also fits wonderfully in responsive designs and has no dependencies";

export type SliderRowId =
  | "basic"
  | "sizes"
  | "line"
  | "colors"
  | "multi"
  | "nonlinear"
  | "lock"
  | "tooltip"
  | "soft"
  | "vertical";

export const SLIDER_ROWS: readonly { id: SliderRowId; title: string; description: string }[] = [
  { id: "basic", title: "Basic Range Slider", description: "A simple single-value slider." },
  { id: "sizes", title: "Sizes", description: "Adjust element size using different slider sizes." },
  { id: "line", title: "Line Style", description: "Customize line handle style using sliders." },
  { id: "colors", title: "Color Scheme Sliders", description: "Sliders styled with theme colors." },
  { id: "multi", title: "Multi Elements Range", description: "Dual-handle slider for selecting a range." },
  {
    id: "nonlinear",
    title: "Value Range Slider (nonlinear)",
    description: "Shows selected value range below the slider.",
  },
  { id: "lock", title: "Locking Sliders Together", description: "Synchronize two sliders with a toggle lock." },
  { id: "tooltip", title: "Tooltip Slider", description: "Displays tooltips with merged slider values." },
  { id: "soft", title: "Soft Limits Slider", description: "Allows overflow beyond defined min/max." },
  { id: "vertical", title: "Vertical Sliders", description: "Sliders arranged vertically." },
];

export const BASIC_VALUE = 59;
export const SIZE_VALUES = { thin: 71, thick: 35 } as const;
export const LINE_VALUES = [20, 71, 36] as const;

export type ColorSliderSpec = {
  tone: Tone;
  value: number;
  handle: "circle" | "line";
};

export const COLOR_SLIDERS: readonly ColorSliderSpec[] = [
  { tone: "primary", value: 94, handle: "circle" },
  { tone: "secondary", value: 73, handle: "circle" },
  { tone: "success", value: 35, handle: "circle" },
  { tone: "primary", value: 50, handle: "line" },
  { tone: "warning", value: 61, handle: "circle" },
  { tone: "danger", value: 27, handle: "circle" },
  { tone: "primary", value: 71, handle: "circle" },
  { tone: "primary", value: 30, handle: "circle" },
];

export const MULTI_VALUES: readonly number[] = [20, 80];

/** Escala não linear: 10% do trilho = 500, 50% = 4000, 100% = 10000. */
export const NONLINEAR_SCALE: SliderScale = [
  { percent: 0, value: 0 },
  { percent: 10, value: 500 },
  { percent: 50, value: 4000 },
  { percent: 100, value: 10000 },
];
export const NONLINEAR_VALUES: readonly number[] = [500, 4000];
export const NONLINEAR_STEP = 10;

export const LOCK_SLIDERS = [
  { id: "first", min: 50, max: 100, value: 60 },
  { id: "second", min: 65, max: 90, value: 80 },
] as const;

export const TOOLTIP_VALUES: readonly number[] = [20, 75];

export const SOFT_LIMITS = { value: 50, overflow: 0, pipDensity: 3, labelValues: [20, 80] } as const;

export const VERTICAL_VALUES = { range: [42, 63], upper: [42], tooltip: [10] } as const;
