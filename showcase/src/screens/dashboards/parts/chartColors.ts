import type { ChartPalette } from "@/components/charts/useDocumentPalette";

/** Nomes de cor do tema Spark (`chart-primary`, `chart-alpha`...), resolvidos a partir dos tokens `ds-*`. */
export type SparkChartColors = {
  primary: string;
  secondary: string;
  /** Verde (`chart-alpha`). */
  alpha: string;
  /** Vermelho (`chart-beta`). */
  beta: string;
  /** Amarelo (`chart-gamma`). */
  gamma: string;
  /** Azul claro (`chart-delta`). */
  delta: string;
  /** Laranja (`chart-zeta`). */
  zeta: string;
  /** Cinza claro (`chart-gray`). */
  gray: string;
  /** Cor de borda das grades (`chart-border-color`). */
  border: string;
  ink: string;
  muted: string;
};

const FALLBACK_COLOR = "#000000";
/** Laranja `chart-zeta` do Spark: o DS ainda não tem token de cor para ele (ver pedidos ao DS). */
const CHART_ZETA_FALLBACK = "#db9052";

function readToken(name: string, fallback: string = FALLBACK_COLOR): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

/** Converte a paleta do showcase para os nomes usados nas opções originais do Spark. */
export function sparkChartColors(palette: ChartPalette): SparkChartColors {
  return {
    primary: palette.primary,
    secondary: palette.secondary,
    alpha: palette.success,
    beta: palette.danger,
    gamma: palette.warning,
    delta: palette.info,
    zeta: readToken("--color-ds-chart-zeta", CHART_ZETA_FALLBACK),
    gray: readToken("--color-ds-surface-pearl"),
    border: palette.hairline,
    ink: palette.ink,
    muted: palette.mutedText,
  };
}
