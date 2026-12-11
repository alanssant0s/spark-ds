import type { ChartPalette } from "@/components/charts/useDocumentPalette";

/** Papéis de cor usados pelos gráficos do Spark (`chart-primary`, `chart-alpha`...), mapeados para tokens `ds-*`. */
export type ChartRoles = {
  primary: string;
  secondary: string;
  /** chart-alpha (verde-água). */
  alpha: string;
  /** chart-beta (rosa/vermelho). */
  beta: string;
  /** chart-gamma (amarelo). */
  gamma: string;
  /** chart-delta (azul claro). */
  delta: string;
  /** chart-zeta (laranja): mistura de aviso e perigo. */
  zeta: string;
  /** chart-gray (trilhas e fundos claros). */
  gray: string;
  /** chart-dark (azul escuro). */
  dark: string;
  /** Texto de maior contraste (rótulos de dados, eixos). */
  ink: string;
  /** Texto e eixos. */
  text: string;
  hairline: string;
};

const HEX_SHORT_LENGTH = 3;
const HEX_LONG_LENGTH = 6;
const HEX_RADIX = 16;
/** Mistura que aproxima o laranja `chart-zeta` do Spark: aviso -> perigo, depois escurecida com o preto do tema. */
const ZETA_DANGER_RATIO = 0.28;
const ZETA_BLACK_RATIO = 0.135;
/** Escurece o primário com o preto do tema para aproximar o `chart-dark` do Spark. */
const DARK_BLACK_RATIO = 0.2;
const TEXT_INK_MIX_RATIO = 0.45;

type Rgb = readonly [number, number, number];

/** Lê `#rgb`/`#rrggbb`; devolve `null` para qualquer outro formato. */
function parseHex(color: string): Rgb | null {
  const rgbMatch = /^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/.exec(color.trim());
  if (rgbMatch) return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!match) return null;
  const digits =
    match[1].length === HEX_SHORT_LENGTH ? [...match[1]].map((digit) => digit + digit).join("") : match[1];
  if (digits.length !== HEX_LONG_LENGTH) return null;
  const channel = (start: number) => Number.parseInt(digits.slice(start, start + 2), HEX_RADIX);
  return [channel(0), channel(2), channel(4)];
}

/** Mistura duas cores de token (`ratio` 0 = a, 1 = b). Cai em `a` se algum token não for hex. */
export function mixColors(a: string, b: string, ratio: number): string {
  const first = parseHex(a);
  const second = parseHex(b);
  if (!first || !second) return a;
  const mixed = first.map((value, index) => Math.round(value + (second[index] - value) * ratio));
  return `rgb(${mixed.join(", ")})`;
}

/** Aplica opacidade a uma cor de token (`#hex` ou `rgb(...)` vindo de `mixColors`). */
export function withAlpha(color: string, alpha: number): string {
  const rgb = parseHex(color);
  if (rgb) return `rgba(${rgb.join(", ")}, ${alpha})`;
  const rgbMatch = /^rgb\(([^)]+)\)$/.exec(color);
  if (rgbMatch) return `rgba(${rgbMatch[1]}, ${alpha})`;
  return color;
}

/** Gradiente discreto entre duas cores, com `steps` tons. */
export function colorRamp(from: string, to: string, steps: number): string[] {
  return Array.from({ length: steps }, (_, index) =>
    mixColors(from, to, steps === 1 ? 0 : index / (steps - 1)),
  );
}

/** Lê um token `ds-*` do `<html>`; usa `fallback` se ele não existir no tema ativo. */
function documentToken(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/** Traduz a paleta do documento para os papéis de cor do Spark. */
export function chartRoles(palette: ChartPalette): ChartRoles {
  const black = documentToken("--color-ds-surface-black", palette.ink);
  const pearl = documentToken("--color-ds-surface-pearl", palette.hairline);
  return {
    primary: palette.primary,
    secondary: palette.secondary,
    alpha: palette.success,
    beta: palette.danger,
    gamma: palette.warning,
    delta: palette.info,
    zeta: mixColors(mixColors(palette.warning, palette.danger, ZETA_DANGER_RATIO), black, ZETA_BLACK_RATIO),
    gray: pearl,
    dark: mixColors(palette.primary, black, DARK_BLACK_RATIO),
    ink: palette.ink,
    text: mixColors(palette.mutedText, palette.ink, TEXT_INK_MIX_RATIO),
    hairline: palette.hairline,
  };
}


/** Amostra um gradiente de várias cores em `t` (0 a 1). */
export function sampleRamp(stops: readonly string[], t: number): string {
  if (stops.length === 1) return stops[0];
  const clamped = Math.min(1, Math.max(0, t));
  const scaled = clamped * (stops.length - 1);
  const lower = Math.min(Math.floor(scaled), stops.length - 2);
  return mixColors(stops[lower], stops[lower + 1], scaled - lower);
}
