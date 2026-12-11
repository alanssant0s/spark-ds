import type { ApexOptions } from "apexcharts";
import { chartRoles, type ChartRoles } from "./chartRoles";
import {
  categoryXAxis,
  dailyRandomWalk,
  LEGEND_HIDDEN,
  legendTop,
  lineMarkers,
  valueYAxis,
  WEEKDAYS_LONG,
  WEEKDAYS_SHORT,
} from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
/** Eixo y do "Line Chart" no ECharts: 0 a 210 em passos de 30. */
const BASIC_LINE_AXIS_MAX = 210;
const BASIC_LINE_TICKS = 7;
const LINE_WIDTH = 2;
const THICK_LINE_WIDTH = 3;
const SMALL_MARKER = 4;
const MEDIUM_MARKER = 5;
const LARGE_MARKER = 6;
const DYNAMIC_SEED = 20231003;
const DYNAMIC_START_UTC = Date.UTC(2023, 9, 3);
const DYNAMIC_POINTS = 120;
const DYNAMIC_SPREAD = 10;

/** Séries "empilhadas" do ECharts (Matcha Latte → Matcha Cocoa). */
export const STACKED_PRODUCT_SERIES: ReadonlyArray<{ name: string; data: number[] }> = [
  { name: "Matcha Latte", data: [120, 132, 101, 134, 90, 230, 210] },
  { name: "Milk Tea", data: [220, 182, 191, 234, 290, 330, 310] },
  { name: "Cheese Cocoa", data: [150, 232, 201, 154, 190, 330, 410] },
  { name: "Cheese Brownie", data: [320, 332, 301, 334, 390, 330, 320] },
  { name: "Matcha Cocoa", data: [820, 932, 901, 934, 1290, 1330, 1320] },
];

export const STEP_SERIES: ReadonlyArray<{ name: string; data: number[] }> = [
  { name: "Step Start", data: [120, 132, 101, 134, 90, 230, 210] },
  { name: "Step Middle", data: [220, 282, 201, 234, 290, 430, 410] },
  { name: "Step End", data: [450, 432, 401, 454, 590, 530, 510] },
];

export const MARKER_MAX_SERIES = [10, 11, 13, 11, 12, 9, 12];
export const MARKER_MIN_SERIES = [1, -2, 2, 5, 3, 2, 0];
export const ALTITUDE_LABELS = ["0", "10", "20", "30", "40", "50", "60", "70", "80"];
export const ALTITUDE_TEMPERATURES = [15, -50, -56.5, -46.5, -22.1, -2.5, -27.7, -55.7, -76.5];

/** Soma acumulada por categoria: reproduz o `stack` do ECharts em séries de linha. */
export function cumulativeSeries(
  series: ReadonlyArray<{ name: string; data: number[] }>,
): Array<{ name: string; data: number[] }> {
  const running: number[] = series[0].data.map(() => 0);
  return series.map((entry) => ({
    name: entry.name,
    data: entry.data.map((value, index) => {
      running[index] += value;
      return running[index];
    }),
  }));
}

/** Tooltip que mostra o valor original (não o acumulado) de cada série. */
export function originalValueTooltip(
  series: ReadonlyArray<{ name: string; data: number[] }>,
): ApexOptions["tooltip"] {
  return {
    shared: true,
    intersect: false,
    y: {
      formatter: (_value: number, details?: { seriesIndex: number; dataPointIndex: number }) =>
        details ? String(series[details.seriesIndex].data[details.dataPointIndex]) : String(_value),
    },
  };
}

/** Anotações Max/Min e médias do "Line Marker" (markPoint/markLine do ECharts). */
export function markerAnnotations(roles: ChartRoles): ApexOptions["annotations"] {
  const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const pointLabel = (text: string, color: string) => ({
    text,
    borderColor: color,
    style: { background: color, color: roles.gray },
  });
  const averageLine = (value: number, color: string) => ({
    y: value,
    borderColor: color,
    strokeDashArray: 4,
    label: { text: `avg ${value.toFixed(1)}`, position: "left", style: { background: color, color: roles.gray } },
  });
  return {
    yaxis: [
      averageLine(average(MARKER_MAX_SERIES), roles.primary),
      averageLine(average(MARKER_MIN_SERIES), roles.beta),
    ],
    points: [
      { x: WEEKDAYS_LONG[2], y: 13, marker: { size: 0 }, label: pointLabel("Max", roles.primary) },
      { x: WEEKDAYS_LONG[5], y: 9, marker: { size: 0 }, label: pointLabel("Min", roles.primary) },
      { x: WEEKDAYS_LONG[1], y: -2, marker: { size: 0 }, label: pointLabel("Weekly lowest", roles.beta) },
    ],
  };
}

const lineBase = (roles: ChartRoles): ApexOptions => ({
  stroke: { curve: "straight", width: LINE_WIDTH },
  legend: LEGEND_HIDDEN,
  xaxis: categoryXAxis(WEEKDAYS_SHORT, roles),
  yaxis: valueYAxis(roles),
  colors: [roles.primary],
});

const dynamicWalk = dailyRandomWalk(DYNAMIC_SEED, DYNAMIC_START_UTC, DYNAMIC_POINTS, DYNAMIC_SPREAD);

export const echartLineCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-line", title: "Line Chart", height: CHART_HEIGHT },
    {
      type: "line",
      series: [{ name: "Value", data: [150, 180, 120, 190, 110, 170, 130] }],
      hollowMarkers: true,
      buildOptions: (roles) => ({
        ...lineBase(roles),
        markers: lineMarkers(SMALL_MARKER),
        yaxis: { ...valueYAxis(roles), min: 0, max: BASIC_LINE_AXIS_MAX, tickAmount: BASIC_LINE_TICKS },
      }),
    },
  ),
  singleChart(
    { id: "chart-line-stacked", title: "Line Stacked Chart", height: CHART_HEIGHT },
    {
      type: "line",
      series: cumulativeSeries(STACKED_PRODUCT_SERIES),
      buildOptions: (roles) => ({
        ...lineBase(roles),
        colors: [roles.delta, roles.alpha, roles.beta, roles.gamma, roles.primary],
        xaxis: categoryXAxis(WEEKDAYS_LONG, roles),
        markers: lineMarkers(LARGE_MARKER),
        tooltip: originalValueTooltip(STACKED_PRODUCT_SERIES),
      }),
    },
  ),
  singleChart(
    { id: "chart-line-marker", title: "Line Marker", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Max", data: MARKER_MAX_SERIES },
        { name: "Min", data: MARKER_MIN_SERIES },
      ],
      buildOptions: (roles) => ({
        ...lineBase(roles),
        colors: [roles.primary, roles.beta],
        xaxis: categoryXAxis(WEEKDAYS_LONG, roles),
        markers: lineMarkers(MEDIUM_MARKER),
        annotations: markerAnnotations(roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-dynamic-line", title: "Dynamic Line", height: CHART_HEIGHT },
    {
      type: "line",
      series: [{ name: "Fake Data", data: dynamicWalk }],
      buildOptions: (roles) => ({
        ...lineBase(roles),
        colors: [roles.zeta],
        stroke: { curve: "straight", width: THICK_LINE_WIDTH },
        xaxis: { type: "datetime", labels: { style: { colors: roles.text } }, axisTicks: { show: false } },
        markers: { size: 0 },
        tooltip: { x: { format: "d MMMM, yyyy" } },
      }),
    },
  ),
  singleChart(
    { id: "chart-step-line", title: "Step Line", height: CHART_HEIGHT },
    {
      type: "line",
      series: STEP_SERIES.map((entry) => ({ ...entry })),
      buildOptions: (roles) => ({
        ...lineBase(roles),
        colors: [roles.zeta, roles.beta, roles.alpha],
        stroke: { curve: "stepline", width: LINE_WIDTH },
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-line-y-category", title: "Line Y Category", height: CHART_HEIGHT },
    {
      type: "line",
      series: [{ name: "Altitude (km) vs. temperature (°C)", data: ALTITUDE_TEMPERATURES }],
      buildOptions: (roles) => ({
        ...lineBase(roles),
        stroke: { curve: "smooth", width: THICK_LINE_WIDTH },
        legend: legendTop(roles),
        xaxis: {
          ...categoryXAxis(ALTITUDE_LABELS, roles),
          labels: { formatter: (value: string) => `${value} km`, style: { colors: roles.text } },
        },
        yaxis: { labels: { formatter: (value: number) => `${value} °C`, style: { colors: roles.text } } },
        markers: lineMarkers(LARGE_MARKER),
        tooltip: { y: { formatter: (value: number) => `${value}°C` } },
      }),
    },
  ),
];
