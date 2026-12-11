import type { ApexOptions } from "apexcharts";
import type { PacesChartBuilder } from "../parts/PacesChart";
import { donutBuilder, salesReportBuilder } from "./sharedCharts";

export const WEEKLY_CHART_HEIGHT = 247;
export const SALES_REPORT_HEIGHT = 359;
export const STORE_DONUT_HEIGHT = 210;
const STORE_DONUT_NARROW_WIDTH = 180;

export const buildStorePerformanceDonut: PacesChartBuilder = donutBuilder({
  height: STORE_DONUT_HEIGHT,
  narrowWidth: STORE_DONUT_NARROW_WIDTH,
  labels: ["Direct", "Affiliate", "Sponsored"],
  colors: (c) => [c.primary, c.gamma, c.gray],
});

/** Faixa semanal em "dumbbell" (rangeBar horizontal) com a cor primária nas duas pontas. */
export const buildWeeklyPerformance: PacesChartBuilder = (c): ApexOptions => ({
  chart: { height: WEEKLY_CHART_HEIGHT, type: "rangeBar", toolbar: { show: false }, zoom: { enabled: false } },
  plotOptions: { bar: { horizontal: true, isDumbbell: true, dumbbellColors: [[c.primary, c.primary]] } },
  legend: { show: false },
  fill: {
    type: "gradient",
    gradient: { gradientToColors: [c.primary, c.gamma, c.gray], inverseColors: false, stops: [0, 100] },
  },
  xaxis: { type: "category", axisBorder: { show: false } },
  yaxis: { axisBorder: { show: false }, labels: { offsetX: 10 } },
  grid: { padding: { top: -20, right: 0, bottom: -10, left: 0 } },
});

export const buildEcommerceSalesReport: PacesChartBuilder = salesReportBuilder(SALES_REPORT_HEIGHT, (c) => c.alpha);
