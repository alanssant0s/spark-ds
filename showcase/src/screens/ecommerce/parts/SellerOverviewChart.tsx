import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import { ApexChart } from "@/components/charts/ApexChart";
import type { ChartPalette } from "@/components/charts/useDocumentPalette";
import { SELLER_OVERVIEW_SERIES } from "@/data/ecommerce/reports";
import { SELLER_OVERVIEW_MONTHS } from "@/data/ecommerce/sellers";

const CHART_HEIGHT = 370;
const BAR_COLUMN_WIDTH = "30%";
const BAR_RADIUS = 5;
const REFUND_DASH = 8;

const SERIES = [
  { name: "Orders", type: "area", data: [...SELLER_OVERVIEW_SERIES.orders] },
  { name: "Earnings", type: "bar", data: [...SELLER_OVERVIEW_SERIES.earnings] },
  { name: "Refunds", type: "line", data: [...SELLER_OVERVIEW_SERIES.refunds] },
];

const salesLabel = (value: number | undefined) => (value === undefined ? "" : `${value.toFixed(0)} Sales`);

const OPTIONS: ApexOptions = {
  chart: { type: "line" },
  stroke: { curve: "straight", dashArray: [0, 0, REFUND_DASH], width: [2, 0, 2.2] },
  fill: { opacity: [0.1, 0.9, 1] },
  markers: { size: [0, 0, 0], strokeWidth: 2, hover: { size: 4 } },
  xaxis: { categories: [...SELLER_OVERVIEW_MONTHS], axisTicks: { show: false }, axisBorder: { show: false } },
  grid: { xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } }, padding: { top: 0, right: 0, bottom: 10, left: 0 } },
  legend: { show: true },
  plotOptions: { bar: { columnWidth: BAR_COLUMN_WIDTH, borderRadius: BAR_RADIUS } },
  tooltip: {
    shared: true,
    y: [{ formatter: salesLabel }, { formatter: (value: number) => `$${value.toFixed(2)}k` }, { formatter: salesLabel }],
  },
};

/** Gráfico "Seller Overview": pedidos (área), ganhos (barras) e reembolsos (linha tracejada). */
export function SellerOverviewChart() {
  const buildOptions = useMemo(() => (palette: ChartPalette): ApexOptions => ({ colors: [palette.success, palette.info, palette.warning] }), []);
  return <ApexChart type="line" series={SERIES} options={OPTIONS} buildOptions={buildOptions} height={CHART_HEIGHT} />;
}
