import { useMemo } from "react";
import { useDocumentPalette, type ChartPalette } from "@/components/charts/useDocumentPalette";
import { ROLE_ALPHA_SEPARATOR, ROLE_PREFIX, type ChartRole } from "@/data/charts-apex/types";

export type ChartColors = Record<ChartRole, string>;

type Rgb = readonly [number, number, number];

const HEX_RADIX = 16;
const BYTE_MAX = 255;
const SHORT_HEX_LENGTH = 3;
const HEX_PAIR = 2;
/** Pesos (warning, danger, preto) da mistura que aproxima o laranja `zeta` (#db9052) do Spark. */
const ZETA_WEIGHTS = { warning: 0.62, danger: 0.245, black: 0.135 } as const;
/** Peso do primário na mistura com o preto do tema que aproxima o azul escuro `dark` (#1a57a1). */
const DARK_PRIMARY_WEIGHT = 0.8;

function parseColor(value: string): Rgb | null {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (hex?.[1]) {
    const digits = hex[1].length === SHORT_HEX_LENGTH ? [...hex[1]].map((digit) => digit + digit).join("") : hex[1];
    const channels = [0, 1, 2].map((index) =>
      Number.parseInt(digits.slice(index * HEX_PAIR, index * HEX_PAIR + HEX_PAIR), HEX_RADIX),
    );
    return [channels[0] ?? 0, channels[1] ?? 0, channels[2] ?? 0];
  }
  const rgb = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(value.trim());
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return null;
}

function toHex(rgb: Rgb): string {
  return `#${rgb.map((channel) => Math.round(channel).toString(HEX_RADIX).padStart(HEX_PAIR, "0")).join("")}`;
}

/** Mistura `first` (peso `weight`) com `second`; se algum não for legível, devolve `first`. */
function mixColors(first: string, second: string, weight: number): string {
  const a = parseColor(first);
  const b = parseColor(second);
  if (!a || !b) return first;
  const channel = (index: 0 | 1 | 2): number => Math.min(BYTE_MAX, a[index] * weight + b[index] * (1 - weight));
  return toHex([channel(0), channel(1), channel(2)]);
}

/** `rgba(...)` da cor com a opacidade dada; sem leitura possível, devolve a cor original. */
function withAlpha(color: string, alpha: number): string {
  const rgb = parseColor(color);
  return rgb ? `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})` : color;
}

function documentToken(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/**
 * Traduz os papéis de cor do Spark para os tokens `ds-*` do tema ativo:
 * alpha = success, beta = danger, gamma = warning, delta = info.
 */
export function resolveChartColors(palette: ChartPalette): ChartColors {
  const black = documentToken("--color-ds-surface-black", palette.ink);
  const pearl = documentToken("--color-ds-surface-pearl", palette.hairline);
  const warningDanger = mixColors(
    palette.warning,
    palette.danger,
    ZETA_WEIGHTS.warning / (ZETA_WEIGHTS.warning + ZETA_WEIGHTS.danger),
  );
  return {
    primary: palette.primary,
    secondary: palette.secondary,
    alpha: palette.success,
    beta: palette.danger,
    gamma: palette.warning,
    delta: palette.info,
    zeta: mixColors(warningDanger, black, 1 - ZETA_WEIGHTS.black),
    gray: pearl,
    dark: mixColors(palette.primary, black, DARK_PRIMARY_WEIGHT),
    border: pearl,
    body: palette.ink,
    canvas: documentToken("--color-ds-canvas", palette.hairline),
    onColor: documentToken("--color-ds-on-primary", palette.hairline),
    muted: palette.mutedText,
    track: pearl,
  };
}

/** Cores dos gráficos para o tema atual. */
export function useChartColors(): ChartColors {
  const palette = useDocumentPalette();
  return useMemo(() => resolveChartColors(palette), [palette]);
}

function isChartRole(name: string, colors: ChartColors): name is ChartRole {
  return name in colors;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

function resolveNode(node: unknown, colors: ChartColors): unknown {
  if (typeof node === "string" && node.startsWith(ROLE_PREFIX)) {
    const [name = "", alpha] = node.slice(ROLE_PREFIX.length).split(ROLE_ALPHA_SEPARATOR);
    const color = isChartRole(name, colors) ? colors[name] : colors.primary;
    return alpha === undefined ? color : withAlpha(color, Number(alpha));
  }
  if (Array.isArray(node)) return node.map((item) => resolveNode(item, colors));
  if (isPlainObject(node)) {
    return Object.fromEntries(Object.entries(node).map(([key, item]) => [key, resolveNode(item, colors)]));
  }
  return node;
}

/** Troca os marcadores `role("x")` por cores reais, em qualquer profundidade. */
export function resolveRoles<T>(value: T, colors: ChartColors): T {
  return resolveNode(value, colors) as T;
}
