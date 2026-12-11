import type { ApexOptions } from "apexcharts";
import { ORDERS_DAYS, SESSION_DAY_LABELS, SESSION_METRICS, type SessionMetric, type SessionMetricId } from "@/data/dashboards/analytics";
import type { SparkChartBuilder } from "../parts/SparkChart";
import { donutBuilder } from "./sharedCharts";

export const TOTAL_ORDERS_HEIGHT = 263;
export const SESSIONS_OVERVIEW_HEIGHT = 328;
export const USERS_DONUT_HEIGHT = 160;
const USERS_DONUT_NARROW_WIDTH = 180;
const SECONDS_PER_MINUTE = 60;

export const buildTotalOrders: SparkChartBuilder = (c): ApexOptions => ({
  chart: { height: TOTAL_ORDERS_HEIGHT, type: "bar", stacked: true, toolbar: { show: false } },
  plotOptions: { bar: { horizontal: false, columnWidth: "35%" } },
  stroke: { width: 0 },
  markers: { size: 0 },
  colors: [c.primary, c.alpha],
  tooltip: { shared: true, intersect: false },
  xaxis: {
    categories: ORDERS_DAYS,
    tickAmount: 6,
    labels: { rotate: 0, style: { fontSize: "11px" } },
    tickPlacement: "on",
  },
  legend: { offsetY: 15 },
  grid: { padding: { top: -10, right: 0, bottom: -10, left: 10 } },
});

function formatterFor(unit: SessionMetric["unit"]): (value: number) => string {
  if (unit === "%") return (value) => `${value}%`;
  if (unit === "duration") {
    return (value) => `${Math.floor(value / SECONDS_PER_MINUTE)}m ${value % SECONDS_PER_MINUTE}s`;
  }
  return (value) => `${value}k`;
}

function sessionsBuilder(metric: SessionMetric): SparkChartBuilder {
  const formatter = formatterFor(metric.unit);
  return (c): ApexOptions => ({
    chart: { type: "area", height: SESSIONS_OVERVIEW_HEIGHT, toolbar: { show: false } },
    stroke: { width: [2, 2], dashArray: [0, 5], curve: "smooth" },
    colors: [c.primary, c.gamma],
    grid: { strokeDashArray: 7 },
    xaxis: { type: "category", categories: SESSION_DAY_LABELS, axisBorder: { show: false }, labels: { offsetY: 2 } },
    yaxis: { tickAmount: 3, min: 0, labels: { offsetX: -10 } },
    legend: { show: false },
    fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0, stops: [0, 95] } },
    tooltip: { y: { formatter } },
  });
}

export const SESSION_BUILDERS: Record<SessionMetricId, SparkChartBuilder> = {
  "session-users": sessionsBuilder(SESSION_METRICS[0]),
  "total-sessions": sessionsBuilder(SESSION_METRICS[1]),
  "session-bounce-rate": sessionsBuilder(SESSION_METRICS[2]),
  "session-duration": sessionsBuilder(SESSION_METRICS[3]),
};

export const buildUsersDonut: SparkChartBuilder = donutBuilder({
  height: USERS_DONUT_HEIGHT,
  narrowWidth: USERS_DONUT_NARROW_WIDTH,
  labels: ["Organic", "Referral", "Paid"],
  colors: (c) => [c.primary, c.zeta, c.alpha],
});
