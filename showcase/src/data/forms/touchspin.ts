import type { ButtonAppearance, ButtonTone } from "@/screens/forms/parts/ToneButton";

export const TOUCHSPIN_DEFAULTS = { value: 100, min: 0, max: 800_000, step: 1 } as const;
export const VERTICAL_TOUCHSPIN = { value: 1, min: 0, max: 10, step: 1 } as const;
export const TOUCHSPIN_BADGE = "Exclusive";

export type TouchspinLayout = "split" | "end" | "start";
export type TouchspinShape = "default" | "pill" | "pill-group" | "flush";

export type TouchspinSpec = {
  layout: TouchspinLayout;
  tone: ButtonTone;
  appearance: ButtonAppearance;
  shape?: TouchspinShape;
};

const LIGHT: Pick<TouchspinSpec, "tone" | "appearance"> = { tone: "light", appearance: "solid" };

export const DEFAULT_SPINS: readonly TouchspinSpec[] = [
  { layout: "split", ...LIGHT },
  { layout: "end", ...LIGHT },
  { layout: "start", ...LIGHT },
];

export const SIZE_SPINS: readonly TouchspinSpec[] = [
  { layout: "split", ...LIGHT },
  { layout: "split", ...LIGHT },
];

export const COLOR_SPINS: readonly TouchspinSpec[] = [
  { layout: "split", tone: "primary", appearance: "solid" },
  { layout: "split", tone: "secondary", appearance: "solid" },
  { layout: "split", tone: "info", appearance: "solid" },
  { layout: "split", tone: "success", appearance: "solid" },
  { layout: "split", tone: "warning", appearance: "solid" },
  { layout: "split", tone: "danger", appearance: "solid" },
  { layout: "split", tone: "dark", appearance: "solid" },
  { layout: "split", tone: "primary", appearance: "soft" },
];

export const STYLE_SPINS: readonly TouchspinSpec[] = [
  { layout: "split", tone: "primary", appearance: "solid", shape: "pill" },
  { layout: "split", tone: "primary", appearance: "soft", shape: "pill-group" },
  { layout: "split", tone: "primary", appearance: "soft", shape: "flush" },
];

export type VerticalSpec = {
  side: "start" | "end";
  plus: { tone: ButtonTone; appearance: ButtonAppearance };
  minus: { tone: ButtonTone; appearance: ButtonAppearance };
  /** Fundo único para os dois botões (versão escura). */
  joined?: boolean;
};

export const VERTICAL_SPINS: readonly VerticalSpec[] = [
  { side: "start", plus: { tone: "success", appearance: "soft" }, minus: { tone: "danger", appearance: "soft" } },
  { side: "start", plus: { tone: "success", appearance: "solid" }, minus: { tone: "danger", appearance: "solid" } },
  { side: "start", plus: { tone: "dark", appearance: "solid" }, minus: { tone: "dark", appearance: "solid" }, joined: true },
  { side: "end", plus: { tone: "dark", appearance: "solid" }, minus: { tone: "dark", appearance: "solid" }, joined: true },
];

export type TouchspinRowSpec =
  | { id: string; title: string; kind: "list"; spins: readonly TouchspinSpec[]; gap: "md" | "sm" }
  | { id: string; title: string; kind: "state"; state: "readonly" | "disabled" }
  | { id: string; title: string; kind: "vertical" };

export const TOUCHSPIN_ROWS: readonly TouchspinRowSpec[] = [
  { id: "default", title: "Default Touchspin", kind: "list", spins: DEFAULT_SPINS, gap: "md" },
  { id: "sizes", title: "Sizes", kind: "list", spins: SIZE_SPINS, gap: "md" },
  { id: "colors", title: "Colors", kind: "list", spins: COLOR_SPINS, gap: "sm" },
  { id: "readonly", title: "Readonly", kind: "state", state: "readonly" },
  { id: "disabled", title: "Disabled", kind: "state", state: "disabled" },
  { id: "style", title: "Style", kind: "list", spins: STYLE_SPINS, gap: "sm" },
  { id: "vertical", title: "Vertical Style", kind: "vertical" },
];
