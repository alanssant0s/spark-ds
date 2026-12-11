import { useCallback } from "react";
import type { ApexOptions } from "apexcharts";
import { ApexChart } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { chartRoles } from "@/data/charts-other/chartRoles";
import { NO_ANIMATION } from "@/data/charts-other/shared";
import type { ChartPanel } from "@/data/charts-other/types";

/** Apex pode devolver um canvas mais alto que o pedido (arcos parciais); limita o excesso. */
const MAX_HEIGHT_FACTOR = 1.08;

/** Grade do ECharts: linhas contínuas, não tracejadas como o padrão do `ApexChart`. */
const CANVAS_TOKEN = "--color-ds-canvas";
const HOLLOW_STROKE_WIDTH = 2;
const ECHARTS_GRID: NonNullable<ApexOptions["grid"]> = { strokeDashArray: 0 };

/** Marcadores de linha do ECharts são círculos vazados: miolo da cor do cartão e contorno da série. */
function hollowMarkers(options: ApexOptions): ApexOptions["markers"] {
  const markers = options.markers;
  if (!markers || typeof markers.size !== "number" || markers.size <= 0) return markers;
  const canvas = getComputedStyle(document.documentElement).getPropertyValue(CANVAS_TOKEN).trim();
  return { ...markers, colors: [canvas], strokeColors: options.colors?.filter((color): color is string => typeof color === "string"), strokeWidth: HOLLOW_STROKE_WIDTH };
}

type ApexPanelProps = {
  panel: ChartPanel;
  height: number;
};

/** Um painel Apex: converte a paleta do documento em papéis de cor do Paces e delega ao `ApexChart`. */
export function ApexPanel({ panel, height }: ApexPanelProps) {
  const { buildOptions } = panel;
  const resolveOptions = useCallback(
    (palette: ChartPalette): ApexOptions => {
      const options = buildOptions ? buildOptions(chartRoles(palette), palette) : {};
      return {
        ...options,
        chart: { ...NO_ANIMATION, ...options.chart },
        grid: { ...ECHARTS_GRID, ...options.grid },
        markers: panel.hollowMarkers ? hollowMarkers(options) : options.markers,
      };
    },
    [buildOptions, panel.hollowMarkers],
  );
  return (
    <div className="flex items-center overflow-hidden" style={{ minHeight: height, maxHeight: height * MAX_HEIGHT_FACTOR }}>
      <ApexChart className="w-full" type={panel.type} series={panel.series} height={height} buildOptions={resolveOptions} />
    </div>
  );
}
