import type { ApexOptions } from "apexcharts";
import { MONTHS } from "@/data/dashboards/chartSeries";
import type { PacesChartBuilder } from "../parts/PacesChart";
import type { PacesChartColors } from "../parts/chartColors";

const DONUT_SIZE = "75%";
const DONUT_STROKE_WIDTH = 0;
const NARROW_BREAKPOINT = 480;
const SPARKLINE_GRADIENT_STOPS = [0, 100];
const SPARKLINE_STROKE_WIDTH = 2;
const SPARKLINE_FILL_FROM = 0.5;
const GRID_DASH = 7;

type DonutConfig = {
  height: number;
  narrowWidth: number;
  labels: string[];
  colors: (colors: PacesChartColors) => string[];
  /** Soma das séries seguida de "k" no centro do donut. */
  totalSuffix?: string;
};

/** Fábrica de donut com total no centro (Store Performance, Total Users, Most Leads...). */
export function donutBuilder({ height, narrowWidth, labels, colors, totalSuffix }: DonutConfig): PacesChartBuilder {
  return (palette): ApexOptions => ({
    chart: { height, type: "donut" },
    legend: { show: false },
    stroke: { width: DONUT_STROKE_WIDTH },
    plotOptions: {
      pie: {
        donut: {
          size: DONUT_SIZE,
          labels: {
            show: true,
            name: { color: palette.ink },
            value: { color: palette.ink },
            total: {
              showAlways: true,
              show: true,
              color: palette.ink,
              ...(totalSuffix === undefined
                ? {}
                : {
                    formatter: (w: { globals: { seriesTotals: number[] } }) =>
                      `${w.globals.seriesTotals.reduce((sum, value) => sum + value, 0)}${totalSuffix}`,
                  }),
            },
          },
        },
      },
    },
    labels,
    colors: colors(palette),
    dataLabels: { enabled: false },
    responsive: [{ breakpoint: NARROW_BREAKPOINT, options: { chart: { width: narrowWidth } } }],
  });
}

const formatCurrencyThousands = (value: number): string => `$${value}k`;

/** Sales Report: receita em área degradê e pedidos em linha tracejada. */
export function salesReportBuilder(height: number, secondaryColor: (c: PacesChartColors) => string): PacesChartBuilder {
  return (c): ApexOptions => ({
    chart: { type: "line", height, toolbar: { show: false }, offsetX: 0 },
    stroke: { width: [3, 2], curve: "smooth", dashArray: [0, 8] },
    colors: [c.secondary, secondaryColor(c)],
    grid: { strokeDashArray: GRID_DASH },
    xaxis: { type: "category", axisBorder: { show: false }, labels: { offsetY: 2 } },
    yaxis: {
      tickAmount: 4,
      min: 0,
      max: 100,
      labels: { show: true, offsetX: -10 },
      axisBorder: { show: false },
    },
    dataLabels: { enabled: false },
    markers: { size: 0 },
    tooltip: { y: { formatter: formatCurrencyThousands } },
    fill: {
      opacity: [1, 0.5],
      type: ["gradient", "solid"],
      gradient: { type: "vertical", inverseColors: false, opacityFrom: 0.5, opacityTo: 0, stops: [0, 70] },
    },
    legend: { offsetY: 15 },
  });
}

/** Sparkline de área (KPI de CRM, Finance, widgets-charts). */
export function sparklineAreaBuilder(height: number, color: (c: PacesChartColors) => string): PacesChartBuilder {
  return (c): ApexOptions => ({
    chart: { type: "area", height, sparkline: { enabled: true } },
    stroke: { width: SPARKLINE_STROKE_WIDTH, curve: "smooth" },
    markers: { size: 0 },
    colors: [color(c)],
    tooltip: { fixed: { enabled: false }, x: { show: false }, marker: { show: false } },
    fill: {
      opacity: [1],
      type: ["gradient"],
      gradient: {
        type: "vertical",
        inverseColors: false,
        opacityFrom: SPARKLINE_FILL_FROM,
        opacityTo: 0,
        stops: SPARKLINE_GRADIENT_STOPS,
      },
    },
  });
}

/** Sparkline de colunas arredondadas. */
export function sparklineBarBuilder(height: number, color: (c: PacesChartColors) => string): PacesChartBuilder {
  return (c): ApexOptions => ({
    chart: { type: "bar", height, sparkline: { enabled: true } },
    plotOptions: { bar: { horizontal: false, columnWidth: "60%", borderRadius: 4 } },
    colors: [color(c)],
    tooltip: { x: { show: false }, fixed: { enabled: false }, marker: { show: false } },
  });
}

/** Sparkline de linha. */
export function sparklineLineBuilder(height: number, color: (c: PacesChartColors) => string): PacesChartBuilder {
  return (c): ApexOptions => ({
    chart: { type: "line", height, sparkline: { enabled: true } },
    stroke: { width: SPARKLINE_STROKE_WIDTH, curve: "smooth" },
    colors: [color(c)],
    tooltip: { x: { show: false }, marker: { show: false } },
  });
}

/** Financial Overview (Finance e widgets-charts): colunas + área + linha tracejada. */
export function financialOverviewBuilder(
  height: number,
  colors: (c: PacesChartColors) => string[],
): PacesChartBuilder {
  const formatMoney = (value: number): string => `$${value.toFixed(2)}k`;
  return (c): ApexOptions => ({
    chart: { height, type: "line", toolbar: { show: false } },
    stroke: { dashArray: [0, 0, 0, 8], width: [0, 0, 2, 2], curve: "smooth" },
    fill: {
      opacity: [1, 1, 0.1, 1],
      type: ["gradient", "solid", "solid", "solid"],
      gradient: { type: "vertical", inverseColors: false, opacityFrom: 0.5, opacityTo: 0, stops: [0, 70] },
    },
    markers: { size: [0, 0, 0, 0], strokeWidth: 2, hover: { size: 4 } },
    xaxis: {
      categories: [...MONTHS],
      axisTicks: { show: false },
      axisBorder: { show: false },
    },
    yaxis: { min: 0, axisBorder: { show: false } },
    grid: {
      show: true,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      padding: { top: 0, right: -2, bottom: 15, left: 10 },
    },
    legend: { show: true },
    plotOptions: { bar: { columnWidth: "50%", barHeight: "70%", borderRadius: 3 } },
    colors: colors(c),
    tooltip: { shared: true, y: { formatter: formatMoney } },
  });
}

/** Project Status: radialBar de quatro anéis. */
export function projectStatusBuilder(height: number): PacesChartBuilder {
  return (c): ApexOptions => ({
    chart: { height, type: "radialBar" },
    plotOptions: {
      radialBar: {
        track: { margin: 22 },
        hollow: { size: "1%" },
        dataLabels: { name: { show: true }, value: { show: true } },
      },
    },
    stroke: { lineCap: "round" },
    colors: [c.primary, c.gamma, c.secondary, c.beta],
    labels: ["Completed", "In Progress", "Yet to Start", "Cancelled"],
    responsive: [{ breakpoint: 380, options: { chart: { height: 260 } } }],
  });
}

/** Projects Overview: área (cinza) + linha tracejada + 2 colunas. */
export function projectOverviewBuilder(height: number): PacesChartBuilder {
  return (c): ApexOptions => ({
    chart: { type: "line", height, toolbar: { show: false }, offsetX: 0 },
    stroke: { width: [2, 2, 0, 0], curve: "smooth", dashArray: [0, 3, 0, 0] },
    colors: [c.gray, c.gamma, c.primary, c.zeta],
    grid: { strokeDashArray: 1 },
    xaxis: {
      categories: [...MONTHS],
      type: "category",
      axisBorder: { show: false },
      labels: { offsetY: 1 },
    },
    yaxis: { min: 0, labels: { offsetX: -10 }, axisBorder: { show: false } },
    plotOptions: { bar: { horizontal: false, columnWidth: "50%", borderRadius: 3 } },
    legend: { show: false },
    dataLabels: { enabled: false },
    markers: { size: 0 },
    fill: { opacity: [0.2, 1, 1, 1] },
    tooltip: { y: { formatter: formatCurrencyThousands } },
  });
}
