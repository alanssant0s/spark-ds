import type { ApexOptions } from "apexcharts";
import { MONTHS } from "@/data/dashboards/chartSeries";
import type { PacesChartBuilder } from "../parts/PacesChart";
import { donutBuilder, sparklineAreaBuilder, sparklineBarBuilder } from "./sharedCharts";

export const CRM_SPARKLINE_HEIGHT = 50;
export const CRM_BARS_HEIGHT = 60;
export const QUALIFIED_RADIAL_SIZE = 90;
export const DASH_REVENUE_HEIGHT = 324;
export const MOST_LEADS_HEIGHT = 243;
const MOST_LEADS_NARROW_WIDTH = 200;

export const buildCrmAreaSparkline: PacesChartBuilder = sparklineAreaBuilder(CRM_SPARKLINE_HEIGHT, (c) => c.primary);
export const buildCrmBarsSparkline: PacesChartBuilder = sparklineBarBuilder(CRM_BARS_HEIGHT, (c) => c.primary);

export const buildQualifiedRadial: PacesChartBuilder = (c): ApexOptions => ({
  chart: { type: "radialBar", height: QUALIFIED_RADIAL_SIZE, width: QUALIFIED_RADIAL_SIZE },
  stroke: { lineCap: "round" },
  plotOptions: { radialBar: { hollow: { size: "45%" }, dataLabels: { show: false } } },
  grid: { padding: { top: -20, bottom: -20, left: -20, right: -20 } },
  labels: ["Direct"],
  colors: [c.primary],
});

export const buildDashRevenue: PacesChartBuilder = (c): ApexOptions => ({
  chart: { type: "line", height: DASH_REVENUE_HEIGHT, toolbar: { show: false }, offsetX: 0 },
  stroke: { width: [2, 2, 0, 0], curve: "smooth", dashArray: [0, 4, 0, 0] },
  colors: [c.delta, c.secondary, c.alpha, c.gamma],
  grid: { strokeDashArray: 1 },
  xaxis: { categories: [...MONTHS], axisBorder: { show: false }, labels: { offsetY: 1 } },
  yaxis: { labels: { offsetX: -10 }, axisBorder: { show: false } },
  plotOptions: { bar: { horizontal: false, columnWidth: "45%", borderRadius: 4 } },
  legend: { show: false },
  dataLabels: { enabled: false },
  markers: { size: 0 },
  fill: {
    opacity: [1, 1, 1, 1],
    type: ["gradient", "solid"],
    gradient: { type: "vertical", inverseColors: false, opacityFrom: 0.5, opacityTo: 0, stops: [0, 70] },
  },
});

export const buildMostLeadsDonut: PacesChartBuilder = donutBuilder({
  height: MOST_LEADS_HEIGHT,
  narrowWidth: MOST_LEADS_NARROW_WIDTH,
  labels: ["Newsletter", "Instagram", "WhatsApp", "Website"],
  colors: (c) => [c.primary, c.secondary, c.alpha, c.gray],
});
