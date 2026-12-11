import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import { useDocumentPalette, type ChartPalette } from "./useDocumentPalette";

export type ApexChartType =
  | "line"
  | "area"
  | "bar"
  | "pie"
  | "donut"
  | "radialBar"
  | "scatter"
  | "bubble"
  | "heatmap"
  | "candlestick"
  | "boxPlot"
  | "radar"
  | "polarArea"
  | "rangeBar"
  | "rangeArea"
  | "treemap";

export type ApexChartProps = {
  type: ApexChartType;
  series: ApexOptions["series"];
  /** Opções extras, mescladas sobre os padrões do tema. */
  options?: ApexOptions;
  height?: number | string;
  /** Mostra a barra de ferramentas do Apex (zoom, download). */
  toolbar?: boolean;
  /** Recebe a paleta atual para montar `options.colors` sem hex solto. */
  buildOptions?: (palette: ChartPalette) => ApexOptions;
  className?: string;
};

/** Legenda dos gráficos do Spark: 13px. */
const LEGEND_FONT_SIZE = "13px";

/** Padrões visuais do Spark lidos dos tokens `ds-*` do documento. */
function baseOptions(palette: ChartPalette, toolbar: boolean): ApexOptions {
  return {
    chart: {
      toolbar: { show: toolbar },
      fontFamily: palette.fontFamily,
      foreColor: palette.mutedText,
      background: "transparent",
    },
    colors: palette.series,
    grid: { borderColor: palette.hairline, strokeDashArray: 3 },
    dataLabels: { enabled: false },
    stroke: { width: 2, curve: "smooth" },
    legend: {
      fontFamily: palette.secondaryFontFamily,
      fontSize: LEGEND_FONT_SIZE,
      labels: { colors: palette.mutedText },
    },
    tooltip: { theme: "light" },
  };
}

function mergeOptions(base: ApexOptions, extra?: ApexOptions): ApexOptions {
  if (!extra) return base;
  const merged: ApexOptions = { ...base, ...extra };
  merged.chart = { ...base.chart, ...extra.chart };
  merged.grid = { ...base.grid, ...extra.grid };
  merged.stroke = { ...base.stroke, ...extra.stroke };
  merged.legend = { ...base.legend, ...extra.legend };
  return merged;
}

/** Gráfico Apex com cores e fonte vindas dos tokens. É a única biblioteca de gráficos do showcase. */
export function ApexChart({
  type,
  series,
  options,
  height = 300,
  toolbar = false,
  buildOptions,
  className,
}: ApexChartProps) {
  const palette = useDocumentPalette();
  const resolved = useMemo(
    () => mergeOptions(mergeOptions(baseOptions(palette, toolbar), buildOptions?.(palette)), options),
    [palette, toolbar, buildOptions, options],
  );

  return (
    <div className={className}>
      <ReactApexChart type={type} series={series} options={resolved} height={height} width="100%" />
    </div>
  );
}
