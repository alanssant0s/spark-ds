import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import { ApexChart } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { SALES_CHART_MONTHS, SALES_CHART_SERIES } from "@/data/ecommerce/reports";

const CHART_HEIGHT = 400;
const BAR_COLUMN_WIDTH = "40%";
const AXIS_TITLE_FONT_SIZE = "11px";
const AXIS_TITLE_FONT_WEIGHT = 600;
const LINE_WIDTH = 2;
const TAX_FILL_ALPHA = "4d";

const SERIES = [
  { name: "Orders", type: "bar", data: [...SALES_CHART_SERIES.orders] },
  { name: "Refunds", type: "bar", data: [...SALES_CHART_SERIES.refunds] },
  { name: "Avg. Revenue/Order", type: "line", data: [...SALES_CHART_SERIES.averageRevenue] },
  { name: "Revenue", type: "area", data: [...SALES_CHART_SERIES.revenue] },
  { name: "Tax", type: "bar", data: [...SALES_CHART_SERIES.tax] },
];

const axisTitle = (text: string) => ({ text, style: { fontSize: AXIS_TITLE_FONT_SIZE, fontWeight: AXIS_TITLE_FONT_WEIGHT } });

const OPTIONS: ApexOptions = {
  chart: { type: "line", stacked: false },
  stroke: { width: [0, 0, LINE_WIDTH, LINE_WIDTH, LINE_WIDTH], curve: "smooth" },
  plotOptions: { bar: { columnWidth: BAR_COLUMN_WIDTH } },
  xaxis: { categories: [...SALES_CHART_MONTHS] },
  yaxis: [{ title: axisTitle("Orders / Refunds / Avg Revenue") }, { opposite: true, title: axisTitle("Revenue / Tax") }],
  legend: { show: false },
};

/** Gráfico misto (barras, linha e área) da página Sales Reports. */
export function SalesMixChart() {
  const buildOptions = useMemo(
    () => (palette: ChartPalette): ApexOptions => ({
      colors: [palette.primary, palette.info, palette.secondary, `${palette.mutedText}${TAX_FILL_ALPHA}`],
    }),
    [],
  );
  return <ApexChart type="line" series={SERIES} options={OPTIONS} buildOptions={buildOptions} height={CHART_HEIGHT} />;
}
