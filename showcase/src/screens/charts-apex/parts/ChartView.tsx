import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import { ApexChart, type ApexChartType } from "@/components/charts/ApexChart";
import type { ChartSpec } from "@/data/charts-apex/types";
import { cn } from "@ds";
import { resolveRoles, useChartColors } from "./chartColors";

export type ChartViewProps = {
  spec: ChartSpec;
  /** Substitui a série do `spec` (gráficos controlados por estado). */
  series?: ApexOptions["series"];
  /** Mesclado sobre `spec.options` (o bloco `chart` é mesclado um nível abaixo). */
  options?: ApexOptions;
  height?: number;
  className?: string;
};

function mergeOptions(base: ApexOptions | undefined, extra: ApexOptions | undefined): ApexOptions | undefined {
  if (!extra) return base;
  return { ...base, ...extra, chart: { ...base?.chart, ...extra.chart } };
}

/**
 * Tipos em que o Apex liga os rótulos de dados por padrão. O wrapper `ApexChart` os desliga, então
 * quando o original não configura `dataLabels` o padrão do Apex precisa ser restaurado aqui.
 */
const DATA_LABELS_ON_BY_DEFAULT: ReadonlySet<ApexChartType> = new Set<ApexChartType>([
  "bar",
  "treemap",
  "pie",
  "donut",
]);

function withApexDataLabelDefaults(type: ApexChartType, options: ApexOptions | undefined): ApexOptions | undefined {
  if (options?.dataLabels !== undefined || options?.chart?.sparkline?.enabled || !DATA_LABELS_ON_BY_DEFAULT.has(type)) {
    return options;
  }
  return { ...options, dataLabels: { enabled: true } };
}

/**
 * O wrapper do Spark passa as opções por `JSON.stringify`, então formatadores e eventos nunca chegam ao
 * Apex: rótulos, tooltips e ticks saem com os formatos padrão. Reproduz isso removendo funções
 * (em arrays viram `null`, como no JSON).
 */
function withoutFunctions<T>(value: T): T {
  if (typeof value === "function") return undefined as T;
  if (Array.isArray(value)) {
    return value.map((item) => (typeof item === "function" ? null : withoutFunctions(item))) as T;
  }
  if (typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype) {
    const entries = Object.entries(value).filter(([, item]) => typeof item !== "function");
    return Object.fromEntries(entries.map(([key, item]) => [key, withoutFunctions(item)])) as T;
  }
  return value;
}

/** Sem animação de entrada por padrão: renderização estável (capturas, `prefers-reduced-motion`). */
function withoutEntryAnimation(options: ApexOptions | undefined): ApexOptions {
  return { ...options, chart: { animations: { enabled: false }, ...options?.chart } };
}

/**
 * O Spark não customiza fonte, cor de rótulos nem tracejado da grade: usa os padrões embutidos do Apex
 * (Helvetica, texto escuro, linhas contínuas). São valores do próprio Apex, não tokens do tema.
 */
const APEX_DEFAULT_FONT_FAMILY = "Helvetica, Arial, sans-serif";
const APEX_DEFAULT_FORE_COLOR = "#373d3f";
const APEX_DEFAULT_GRID_DASH = 0;
const APEX_DEFAULT_GRID_COLOR = "#e0e0e0";

function withApexTextDefaults(options: ApexOptions | undefined): ApexOptions {
  return {
    ...options,
    chart: { fontFamily: APEX_DEFAULT_FONT_FAMILY, foreColor: APEX_DEFAULT_FORE_COLOR, ...options?.chart },
    grid: { strokeDashArray: APEX_DEFAULT_GRID_DASH, borderColor: APEX_DEFAULT_GRID_COLOR, ...options?.grid },
  };
}

/**
 * Regras do CSS do Spark para o Apex: o canvas não herda o `min-height: altura + 15px` e o texto da
 * legenda é sempre `text-xs` (13px) e cinza, mesmo quando o gráfico pede 14px ou a cor da série.
 */
const APEX_WRAPPER_CLASS = "[&_.apexcharts-canvas]:min-h-0! [&_.apexcharts-legend-text]:text-xs! [&_.apexcharts-legend-text]:text-ds-body-muted!";

/** Um gráfico Apex a partir de um `ChartSpec`, com os papéis de cor resolvidos pelo tema. */
export function ChartView({ spec, series, options, height, className }: ChartViewProps) {
  const colors = useChartColors();
  const resolvedOptions = useMemo(
    () => resolveRoles(withoutEntryAnimation(withApexTextDefaults(withApexDataLabelDefaults(spec.type, mergeOptions(withoutFunctions(spec.options), options)))), colors),
    [spec.type, spec.options, options, colors],
  );
  const resolvedSeries = useMemo(() => resolveRoles(series ?? spec.series, colors), [series, spec.series, colors]);

  return (
    <ApexChart
      type={spec.type}
      series={resolvedSeries}
      options={resolvedOptions}
      height={height ?? spec.height}
      className={cn(APEX_WRAPPER_CLASS, className)}
    />
  );
}
