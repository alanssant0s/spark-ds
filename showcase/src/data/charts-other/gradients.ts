const PERCENT_MAX = 100;

export type GradientStop = { offset: number; color: string; opacity: number };

/** Distribui as cores uniformemente de 0 a 100% do gradiente. */
export function gradientStops(colors: readonly string[]): GradientStop[] {
  const lastIndex = Math.max(colors.length - 1, 1);
  return colors.map((color, index) => ({
    offset: (index / lastIndex) * PERCENT_MAX,
    color,
    opacity: 1,
  }));
}
