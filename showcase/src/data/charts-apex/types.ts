import type { ApexOptions } from "apexcharts";
import type { ApexChartType } from "@/components/charts/ApexChart";

/**
 * Papéis de cor dos gráficos do Paces (`chart-primary`, `chart-alpha`...).
 * Cada papel é resolvido em runtime para um token `ds-*` (ver `parts/chartColors.ts`),
 * então os dados nunca carregam hex.
 */
export type ChartRole =
  | "primary"
  | "secondary"
  | "alpha"
  | "beta"
  | "gamma"
  | "delta"
  | "zeta"
  | "gray"
  | "dark"
  | "border"
  | "body"
  | "canvas"
  | "onColor"
  | "muted"
  | "track";

export const ROLE_PREFIX = "role:";

/** Separa o papel da opacidade no marcador (`role:primary@0.7`). */
export const ROLE_ALPHA_SEPARATOR = "@";

/** Marca uma cor como papel; `resolveRoles` troca o marcador pela cor do tema (com opacidade opcional). */
export function role(name: ChartRole, alpha?: number): string {
  return alpha === undefined ? `${ROLE_PREFIX}${name}` : `${ROLE_PREFIX}${name}${ROLE_ALPHA_SEPARATOR}${alpha}`;
}

/** Definição tipada de um gráfico: o que o `ApexChart` precisa, sem JSX. */
export type ChartSpec = {
  id: string;
  /** Título do cartão (igual ao original). */
  title: string;
  type: ApexChartType;
  height: number;
  series: ApexOptions["series"];
  options?: ApexOptions;
};

type AxisSeries = Extract<NonNullable<ApexOptions["series"]>[number], { data?: unknown }>;

/** Pontos de uma série de eixos (pares, objetos `{x, y}` ou intervalos). */
export type SeriesData = NonNullable<AxisSeries["data"]>;
