import type { ApexOptions } from "apexcharts";
import type { ApexChartType } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import type { ChartRoles } from "./chartRoles";
import type { NestedDonutDefinition } from "./nestedDonut";

/** Gera as opções Apex de um painel a partir das cores dos tokens do tema. */
export type PanelOptionsBuilder = (roles: ChartRoles, palette: ChartPalette) => ApexOptions;

/** Um gráfico Apex (um cartão pode juntar vários painéis, ex.: radares lado a lado). */
export type ChartPanel = {
  type: ApexChartType;
  series: ApexOptions["series"];
  buildOptions?: PanelOptionsBuilder;
  /** Marcadores vazados (símbolo `emptyCircle` do ECharts): miolo da cor do cartão, contorno da série. */
  hollowMarkers?: boolean;
};

/** Definição tipada de um cartão de gráfico: título, altura por painel e painéis. */
export type ChartDefinition = {
  id: string;
  title: string;
  /** Altura (px) de cada painel. */
  height: number;
  panels: ChartPanel[];
  /** Título interno do ECharts, centralizado acima dos painéis. */
  caption?: string;
  /** Gráfico de anéis concêntricos (sem equivalente direto no Apex); substitui os painéis. */
  nestedDonut?: NestedDonutDefinition;
  /** Colunas da grade de painéis (padrão: uma por painel). */
  panelColumns?: number;
  /** Ocupa as duas colunas da grade (`col-span-2` do original). */
  wide?: boolean;
  /** Cartão com fundo escuro (ex.: Pictorialbar Dotted). */
  darkSurface?: boolean;
};

/** Atalho para definições com um único painel. */
export function singleChart(
  meta: { id: string; title: string; height: number; darkSurface?: boolean; wide?: boolean },
  panel: ChartPanel,
): ChartDefinition {
  return { ...meta, panels: [panel] };
}
