import type { ApexOptions } from "apexcharts";
import { gradientStops } from "./gradients";
import { chartRoles, withAlpha, type ChartRoles } from "./chartRoles";
import {
  bottomUp,
  categoryXAxis,
  LEGEND_HIDDEN,
  legendTop,
  MONTHS_LONG,
  MONTHS_SHORT,
  valueYAxis,
  WEEKDAYS_SHORT,
} from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const BAR_RADIUS = 3;
const PILL_RADIUS = 10;
const SEMI_OPAQUE = 0.75;
const COLUMN_WIDTH = "60%";
const NARROW_COLUMN_WIDTH = "50%";
const TWO_BAR_CATEGORY_COUNT = 9;
const MIXED_LEGEND_GAP = 12;
const PROGRESS_BAR_HEIGHT = "55%";
const PROGRESS_AXIS_MAX = 1400;
const BASIC_BAR_MIN = 600;
const DATA_LABEL_SIZE = "12px";
const BAR_RACE_HEIGHT = 300;
const GRADIENT_BAR_COUNT = 20;
const GAP_VALUE = 0;

const MONTHLY_TOTALS = [820, 950, 1100, 1250, 1420, 1600, 1800, 1750, 1580, 1400, 1250, 1080];
const PROGRESS_VALUES = [1020, 1160, 1300, 958, 1240, 1020];
const HORIZONTAL_VALUES = [1020, 1160, 1300, 958, 1240, 1020, 1409, 1200, 1051, 1120, 1240, 1054];
const NEGATIVE_LABELS = ["Ten", "Nine", "Eight", "Seven", "Six", "Five", "Four", "Three", "Two", "One"];
const NEGATIVE_VALUES = [-0.07, -0.09, 0.2, 0.44, -0.23, 0.08, -0.17, 0.47, -0.36, 0.18];
const COUNTRIES = ["Brazil", "Indonesia", "USA", "India", "China", "World"];
const POPULATION_2011 = [18203, 23489, 29034, 104970, 131744, 630230];
const POPULATION_2012 = [19325, 23438, 31000, 121594, 134141, 681807];
const GRADIENT_VALUES = [220, 182, 191, 234, 290, 330, 310, 123, 442, 321, 90, 149, 210, 122, 133, 334, 198, 123, 125, 220];
/** O eixo do original mostra só as 4 primeiras categorias (`max: 3`), ordenadas por valor. */
const RACE_LABELS = ["A", "B", "C", "D"];
const RACE_VALUES = [1850, 1420, 960, 540];

/** `group` reproduz as duas pilhas (`stack: "a"` e `stack: "b"`) lado a lado em cada categoria. */
export const STACKED_BAR_SERIES: ReadonlyArray<{ name: string; group: string; data: Array<number | null> }> = [
  { name: "a", group: "a", data: [120, 200, 150, 80, 70, 110, 130] },
  { name: "b", group: "a", data: [10, 46, 64, null, 0, null, 0] },
  { name: "c", group: "a", data: [30, null, 0, 20, 10, null, 0] },
  { name: "d", group: "b", data: [30, null, 0, 20, 10, null, 0] },
  { name: "e", group: "b", data: [10, 20, 150, 0, null, 50, 10] },
];

export const HORIZONTAL_STACKED_SERIES: ReadonlyArray<{ name: string; data: number[] }> = [
  { name: "Direct", data: [320, 302, 301, 334, 390, 330, 320] },
  { name: "Mail Ad", data: [120, 132, 101, 134, 90, 230, 210] },
  { name: "Affiliate Ad", data: [220, 182, 191, 234, 290, 330, 310] },
  { name: "Video Ad", data: [150, 212, 201, 154, 190, 330, 410] },
  { name: "Search Engine", data: [820, 832, 901, 934, 1290, 1330, 1320] },
];

const columnBase = (roles: ChartRoles): ApexOptions => ({
  plotOptions: { bar: { columnWidth: COLUMN_WIDTH, borderRadius: BAR_RADIUS } },
  legend: LEGEND_HIDDEN,
  xaxis: categoryXAxis(WEEKDAYS_SHORT, roles),
  yaxis: valueYAxis(roles),
  stroke: { width: 0 },
});

const horizontalBase = (roles: ChartRoles): ApexOptions => ({
  plotOptions: { bar: { horizontal: true, borderRadius: BAR_RADIUS, barHeight: "60%" } },
  legend: LEGEND_HIDDEN,
  stroke: { width: 0 },
  yaxis: valueYAxis(roles),
});

export const echartBarCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-basic-bar", title: "Basic Bar Chart", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [{ name: "Total", data: MONTHLY_TOTALS }],
      buildOptions: (roles) => ({
        ...columnBase(roles),
        colors: [roles.primary],
        xaxis: categoryXAxis(MONTHS_SHORT, roles),
        yaxis: { min: BASIC_BAR_MIN, labels: { style: { colors: roles.text } } },
      }),
    },
  ),
  singleChart(
    { id: "two-bar", title: "Two Bar Chart", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Actual revenue", data: [24, 14, 30, 24, 32, 32, 18, 12, 32] },
        { name: "Projected revenue", data: [36, 28, 36, 39, 54, 38, 22, 34, 52] },
      ],
      buildOptions: (roles) => ({
        plotOptions: {
          bar: { columnWidth: NARROW_COLUMN_WIDTH, borderRadius: BAR_RADIUS + 1, dataLabels: { position: "top" } },
        },
        colors: [roles.delta, roles.primary],
        dataLabels: {
          enabled: true,
          offsetY: -22,
          style: { fontSize: DATA_LABEL_SIZE, fontWeight: 700, colors: [roles.text, roles.primary] },
        },
        legend: LEGEND_HIDDEN,
        stroke: { width: 0 },
        xaxis: categoryXAxis(MONTHS_LONG.slice(0, TWO_BAR_CATEGORY_COUNT), roles),
        yaxis: { show: false },
      }),
    },
  ),
  singleChart(
    { id: "progress-bar", title: "Progress Bar Chart", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "2025", data: bottomUp(PROGRESS_VALUES) },
        { name: "Remaining", data: bottomUp(PROGRESS_VALUES).map((value) => PROGRESS_AXIS_MAX - value) },
      ],
      buildOptions: (roles) => ({
        ...horizontalBase(roles),
        chart: { stacked: true },
        plotOptions: {
          bar: { horizontal: true, borderRadius: PILL_RADIUS, barHeight: PROGRESS_BAR_HEIGHT, borderRadiusApplication: "around" },
        },
        colors: [withAlpha(roles.primary, SEMI_OPAQUE), roles.gray],
        dataLabels: {
          enabled: true,
          enabledOnSeries: [0],
          style: { fontSize: "13px", fontWeight: 600, colors: [roles.gray] },
        },
        xaxis: { categories: bottomUp(MONTHS_LONG.slice(0, PROGRESS_VALUES.length)), labels: { show: false }, axisBorder: { show: false }, axisTicks: { show: false } },
        grid: { show: false },
        tooltip: { enabledOnSeries: [0] },
      }),
    },
  ),
  singleChart(
    { id: "chart-hori-bar", title: "Horizontal Bar Chart", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [{ name: "2011", data: bottomUp(HORIZONTAL_VALUES) }],
      buildOptions: (roles) => ({
        ...horizontalBase(roles),
        colors: [withAlpha(roles.primary, SEMI_OPAQUE)],
        xaxis: categoryXAxis(bottomUp(MONTHS_LONG), roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-negative", title: "Negative Chart", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [{ name: "Cost", data: bottomUp(NEGATIVE_VALUES) }],
      buildOptions: (roles) => ({
        ...horizontalBase(roles),
        colors: [roles.primary],
        dataLabels: {
          enabled: true,
          formatter: (_value: unknown, details?: { dataPointIndex: number }) =>
            details ? bottomUp(NEGATIVE_LABELS)[details.dataPointIndex] : "",
          style: { colors: [roles.gray] },
        },
        xaxis: { categories: bottomUp(NEGATIVE_LABELS), position: "top", labels: { style: { colors: roles.text } } },
        yaxis: { show: false },
      }),
    },
  ),
  singleChart(
    { id: "chart-series-bar", title: "Bar Chart with Series", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "2011", data: bottomUp(POPULATION_2011) },
        { name: "2012", data: bottomUp(POPULATION_2012) },
      ],
      buildOptions: (roles) => ({
        ...horizontalBase(roles),
        colors: [roles.primary, roles.secondary],
        xaxis: categoryXAxis(bottomUp(COUNTRIES), roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-stacked-bar", title: "Stacked Bar", height: CHART_HEIGHT },
    {
      type: "bar",
      series: STACKED_BAR_SERIES.map((entry) => ({ ...entry })),
      buildOptions: (roles) => ({
        ...columnBase(roles),
        chart: { stacked: true },
        plotOptions: {
          bar: { columnWidth: COLUMN_WIDTH, borderRadius: PILL_RADIUS, borderRadiusApplication: "end", borderRadiusWhenStacked: "last" },
        },
        colors: [roles.primary, roles.secondary, roles.gamma, roles.delta, roles.zeta],
      }),
    },
  ),
  singleChart(
    { id: "chart-horizontal-stacked-bar", title: "Horizontal Stacked Bar", height: CHART_HEIGHT },
    {
      type: "bar",
      series: HORIZONTAL_STACKED_SERIES.map((entry) => ({ name: entry.name, data: bottomUp(entry.data) })),
      buildOptions: (roles) => ({
        ...horizontalBase(roles),
        chart: { stacked: true },
        colors: [roles.primary, roles.secondary, roles.gamma, roles.delta, roles.zeta],
        legend: legendTop(roles),
        dataLabels: { enabled: true, style: { colors: [roles.gray] } },
        xaxis: categoryXAxis(bottomUp(WEEKDAYS_SHORT), roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-bar-race-chart", title: "Bar Race Chart", height: BAR_RACE_HEIGHT },
    {
      type: "bar",
      series: [{ name: "X", data: RACE_VALUES }],
      buildOptions: (roles) => ({
        ...horizontalBase(roles),
        colors: [roles.secondary],
        dataLabels: {
          enabled: true,
          textAnchor: "start",
          offsetX: 6,
          style: { colors: [roles.text] },
        },
        xaxis: categoryXAxis(RACE_LABELS, roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-bar-gradient", title: "Bar Gradient Chart", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [{ name: "Value", data: GRADIENT_VALUES }],
      buildOptions: (roles) => ({
        ...columnBase(roles),
        plotOptions: { bar: { columnWidth: "70%", borderRadius: BAR_RADIUS } },
        fill: {
          type: "gradient",
          gradient: {
            type: "vertical",
            shade: "light",
            opacityFrom: 1,
            opacityTo: 1,
            colorStops: gradientStops([roles.beta, roles.zeta, roles.secondary]),
          },
        },
        xaxis: categoryXAxis(
          Array.from({ length: GRADIENT_BAR_COUNT }, (_, index) => String(index + 1)),
          roles,
        ),
      }),
    },
  ),
  singleChart(
    { id: "chart-mixed-bar", title: "Mixded Bar Chart", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Evaporation", type: "column", data: [2, 4.9, 7, 23.2, 25.6, 76.7, 135.6] },
        { name: "Precipitation", type: "column", data: [2.6, 5.9, 9, 26.4, 28.7, 70.7, 175.6] },
        { name: "Temperature", type: "line", data: [2, 2.2, 3.3, 4.5, 6.3, 10.2, 20.3] },
      ],
      buildOptions: (roles) => ({
        colors: [withAlpha(roles.primary, SEMI_OPAQUE), withAlpha(roles.beta, SEMI_OPAQUE), withAlpha(roles.zeta, SEMI_OPAQUE)],
        plotOptions: { bar: { columnWidth: COLUMN_WIDTH, borderRadius: BAR_RADIUS } },
        stroke: { width: [0, 0, 3], curve: "straight" },
        markers: { size: [0, 0, 5] },
        legend: { ...legendTop(roles), offsetY: 0, itemMargin: { horizontal: 8, vertical: MIXED_LEGEND_GAP } },
        xaxis: categoryXAxis(WEEKDAYS_SHORT, roles),
        yaxis: [
          {
            seriesName: "Evaporation",
            min: 0,
            max: 250,
            tickAmount: 5,
            labels: { formatter: (value: number) => `${value} ml`, style: { colors: roles.text } },
          },
          { seriesName: "Evaporation", show: false, min: 0, max: 250 },
          {
            seriesName: "Temperature",
            opposite: true,
            min: 0,
            max: 25,
            tickAmount: 5,
            labels: { formatter: (value: number) => `${value} °C`, style: { colors: roles.text } },
          },
        ],
      }),
    },
  ),
];
