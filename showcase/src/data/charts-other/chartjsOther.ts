import type { ApexOptions } from "apexcharts";
import { withAlpha, type ChartRoles } from "./chartRoles";
import { seededInts } from "./seeded";
import { MULTI_SERIES_DOUGHNUT } from "./nestedDonut";
import { categoryXAxis, LEGEND_HIDDEN, legendBottom, legendTop, MONTHS_LONG, valueYAxis } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const SOFT_FILL = 0.2;
const COMBO_SEED = 4242;
const COMBO_MONTHS = 8;
const BUBBLE_DEFAULT_RADIUS = 3;
const RADIUS_TO_Z = 10;
const MARKER_SIZE = 8;
const STACK_COLUMN = "30%";
const THIN_COLUMN = "20%";

const SIX_MONTHS = ["January", "February", "March", "April", "May", "June"];
const CHANNELS = ["Organic Search", "Social Media", "Referral", "Email Campaign"];
const CHANNEL_VALUES = [420, 210, 150, 90];
const POLAR_LABELS = ["Jan", "Feb", "March", "April", "May"];
const RADAR_LABELS = ["Jan", "Feb", "March", "April", "May", "June"];

const BUBBLE_ONE: ReadonlyArray<[number, number, number]> = [
  [10, 20, 5], [20, 10, 5], [15, 15, 5], [25, 12, 6], [18, 25, 7], [30, 8, 4],
  [22, 18, 6], [35, 20, 5], [28, 30, 7], [12, 26, 6], [40, 10, 5],
];
const BUBBLE_TWO: ReadonlyArray<[number, number]> = [
  [12, 22], [22, 20], [5, 15], [16, 18], [9, 24], [28, 14], [19, 17], [33, 21], [14, 28], [8, 19], [36, 16],
];
const SCATTER_ONE: Array<[number, number]> = [[10, 50], [50, 10], [15, 15], [20, 45], [25, 18], [34, 38], [42, 30], [28, 20], [55, 15]];
const SCATTER_TWO: Array<[number, number]> = [[15, 45], [40, 20], [30, 5], [35, 25], [18, 25], [40, 8], [22, 32], [48, 16], [38, 22]];

const axes = (roles: ChartRoles, categories: readonly string[]): ApexOptions => ({
  xaxis: categoryXAxis(categories, roles),
  yaxis: valueYAxis(roles),
});

/** Gráficos de pizza/polar sem eixos. */
const slices = (roles: ChartRoles, labels: string[], colors: string[], legend: ApexOptions["legend"]): ApexOptions => ({
  labels,
  colors,
  legend,
  stroke: { width: 3, colors: ["transparent"] },
  dataLabels: { enabled: false },
});

const comboBars = () => seededInts(COMBO_SEED + 1, COMBO_MONTHS, -20, 80);
const comboLine = () => seededInts(COMBO_SEED, COMBO_MONTHS, 20, 90);

export const chartjsOtherCharts: ChartDefinition[] = [
  singleChart(
    { id: "bubble-chart", title: "Bubble", height: CHART_HEIGHT },
    {
      type: "bubble",
      series: [
        { name: "Data One", data: BUBBLE_ONE.map(([x, y, r]) => ({ x, y, z: r * RADIUS_TO_Z })) },
        { name: "Data Two", data: BUBBLE_TWO.map(([x, y]) => ({ x, y, z: BUBBLE_DEFAULT_RADIUS * RADIUS_TO_Z })) },
      ],
      buildOptions: (roles) => ({
        colors: [roles.primary, roles.gray],
        fill: { opacity: SOFT_FILL * 2 },
        stroke: { width: 2, colors: [roles.primary, roles.text] },
        plotOptions: { bubble: { minBubbleRadius: 4, maxBubbleRadius: 14 } },
        legend: legendTop(roles),
        xaxis: { type: "numeric", tickAmount: 8, labels: { style: { colors: roles.text } } },
        yaxis: valueYAxis(roles),
      }),
    },
  ),
  singleChart(
    { id: "combo-bar-line-chart", title: "Combo Bar & Line", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Line Dataset", type: "line", data: comboLine() },
        { name: "Bar Dataset", type: "column", data: comboBars() },
      ],
      buildOptions: (roles) => ({
        ...axes(roles, MONTHS_LONG.slice(0, COMBO_MONTHS)),
        colors: [roles.primary, roles.gray],
        stroke: { curve: "smooth", width: [3, 0] },
        plotOptions: { bar: { columnWidth: THIN_COLUMN } },
        markers: { size: [3, 0], strokeWidth: 0 },
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "stacked-bar-line-chart", title: "Stacked Bar & Line", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Bar Dataset 1", type: "column", data: [30, 20, 50, 40, 60, 70] },
        { name: "Bar Dataset 2", type: "column", data: [20, 15, 30, 25, 35, 40] },
        { name: "Line Dataset", type: "line", data: [60, 55, 90, 75, 95, 110] },
      ],
      buildOptions: (roles) => ({
        ...axes(roles, SIX_MONTHS),
        chart: { stacked: true },
        colors: [roles.alpha, roles.primary, roles.beta],
        stroke: { curve: "smooth", width: [0, 0, 3] },
        plotOptions: { bar: { columnWidth: STACK_COLUMN } },
        markers: { size: [0, 0, 3], strokeWidth: 0 },
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "doughnut-chart", title: "Doughnut", height: CHART_HEIGHT },
    {
      type: "donut",
      series: CHANNEL_VALUES,
      buildOptions: (roles) => ({
        ...slices(roles, CHANNELS, [roles.primary, roles.secondary, roles.gamma, roles.gray], LEGEND_HIDDEN),
        plotOptions: { pie: { donut: { size: "65%" } } },
      }),
    },
  ),
  {
    id: "multi-pie-chart",
    title: "Multi Series Pie",
    height: CHART_HEIGHT,
    panels: [],
    nestedDonut: MULTI_SERIES_DOUGHNUT,
  },
  singleChart(
    { id: "pie-chart", title: "Pie", height: CHART_HEIGHT },
    {
      type: "pie",
      series: CHANNEL_VALUES,
      buildOptions: (roles) => slices(roles, CHANNELS, [roles.zeta, roles.primary, roles.secondary, roles.gray], LEGEND_HIDDEN),
    },
  ),
  singleChart(
    { id: "polar-chart", title: "Polar Area", height: CHART_HEIGHT },
    {
      type: "polarArea",
      series: [12, 19, 14, 15, 20],
      buildOptions: (roles) => ({
        ...slices(roles, POLAR_LABELS, [roles.primary, roles.secondary, roles.delta, roles.gray, withAlpha(roles.primary, 0.5)], legendBottom(roles)),
        stroke: { width: 2, colors: [roles.primary, roles.secondary, roles.delta, roles.text, withAlpha(roles.primary, 0.1)] },
        fill: { opacity: 0.6 },
        yaxis: { show: false },
        plotOptions: { polarArea: { rings: { strokeColor: roles.hairline }, spokes: { connectorColors: roles.hairline } } },
      }),
    },
  ),
  singleChart(
    { id: "radar-chart", title: "Radar", height: CHART_HEIGHT },
    {
      type: "radar",
      series: [
        { name: "Dataset 1", data: [12, 29, 39, 22, 28, 34] },
        { name: "Dataset 2", data: [10, 19, 15, 28, 34, 39] },
      ],
      buildOptions: (roles) => ({
        colors: [roles.primary, roles.alpha],
        fill: { opacity: SOFT_FILL },
        stroke: { width: 2 },
        markers: { size: 3, strokeWidth: 0 },
        legend: legendBottom(roles),
        xaxis: { categories: RADAR_LABELS, labels: { style: { colors: Array(RADAR_LABELS.length).fill(roles.text), fontSize: "14px" } } },
        yaxis: { show: false },
        plotOptions: { radar: { polygons: { strokeColors: roles.hairline, connectorColors: roles.hairline } } },
      }),
    },
  ),
  singleChart(
    { id: "scatter-chart", title: "Scatter", height: CHART_HEIGHT },
    {
      type: "scatter",
      series: [
        { name: "Dataset 1", data: SCATTER_ONE },
        { name: "Dataset 2", data: SCATTER_TWO },
      ],
      buildOptions: (roles) => ({
        colors: [roles.dark, roles.gray],
        markers: { size: MARKER_SIZE, strokeWidth: 2, strokeColors: [roles.dark, roles.text] },
        fill: { opacity: SOFT_FILL * 2 },
        legend: legendTop(roles),
        xaxis: { type: "numeric", tickAmount: 8, labels: { style: { colors: roles.text } } },
        yaxis: valueYAxis(roles),
      }),
    },
  ),
];

