import type { ApexOptions } from "apexcharts";
import type { ChartRoles } from "./chartRoles";
import { categoryXAxis, LEGEND_HIDDEN, legendTop, valueYAxis } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const BAR_RADIUS = 4;
const PILL_RADIUS = 8;
const OUTLINE_WIDTH = 2;
const TINT = 0.2;
const THIN_COLUMN = "28%";
const WIDE_COLUMN = "55%";

const TEN = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const HALF_YEAR = ["Jan", "Feb", "March", "April", "May", "June"];
const FOUR_MONTHS = ["Jan", "Feb", "March", "April"];
const FIVE_MONTHS = ["Jan", "Feb", "March", "April", "May"];

const columnBase = (roles: ChartRoles, categories: readonly string[]): ApexOptions => ({
  plotOptions: { bar: { columnWidth: WIDE_COLUMN, borderRadius: BAR_RADIUS } },
  stroke: { width: 0 },
  legend: LEGEND_HIDDEN,
  xaxis: categoryXAxis(categories, roles),
  yaxis: valueYAxis(roles),
});

export const chartjsBarCharts: ChartDefinition[] = [
  singleChart(
    { id: "basic-bar-chart", title: "Basic Bar", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [{ name: "Value", data: [4, 4, 5, 6, 8, 5, 4, 6, 8, 5] }],
      buildOptions: (roles) => ({ ...columnBase(roles, TEN), colors: [roles.primary] }),
    },
  ),
  singleChart(
    { id: "border-radius-bar-chart", title: "Border Radius", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Fully Rounded", data: [12, -19, 14, -15, 12, -14] },
        { name: "Small Radius", data: [-10, 19, -15, -8, 12, -7] },
      ],
      buildOptions: (roles) => ({
        ...columnBase(roles, HALF_YEAR),
        fill: { opacity: TINT },
        plotOptions: { bar: { columnWidth: WIDE_COLUMN, borderRadius: PILL_RADIUS } },
        colors: [roles.gray, roles.primary],
        stroke: { width: OUTLINE_WIDTH, colors: [roles.text, roles.primary] },
      }),
    },
  ),
  singleChart(
    { id: "floating-bar-chart", title: "Floating", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Fully Rounded", data: [12, -19, 14, -15, 12, -14] },
        { name: "Small Radius", data: [-10, 19, -15, -8, 12, -7] },
      ],
      buildOptions: (roles) => ({
        ...columnBase(roles, HALF_YEAR),
        plotOptions: { bar: { columnWidth: WIDE_COLUMN, borderRadius: 0 } },
        colors: [roles.primary, roles.gray],
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "horizontal-bar-chart", title: "Horizontal", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Fully Rounded", data: [12, -19, 14, -15] },
        { name: "Small Radius", data: [-10, 19, -15, -8] },
      ],
      buildOptions: (roles) => ({
        ...columnBase(roles, FOUR_MONTHS),
        plotOptions: { bar: { horizontal: true, borderRadius: 0, barHeight: "60%" } },
        fill: { opacity: TINT },
        colors: [roles.gray, roles.primary],
        stroke: { width: OUTLINE_WIDTH, colors: [roles.text, roles.primary] },
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "stacked-bar-chart", title: "Stacked", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Dataset 1", data: [12, -19, 14, -15, 8] },
        { name: "Dataset 2", data: [-10, 19, -15, -8, 12] },
        { name: "Dataset 3", data: [-5, 14, -10, -12, 7] },
        { name: "Dataset 4", data: [8, -12, 10, -6, 15] },
      ],
      buildOptions: (roles) => ({
        ...columnBase(roles, FIVE_MONTHS),
        chart: { stacked: true },
        plotOptions: { bar: { columnWidth: WIDE_COLUMN, borderRadius: 0 } },
        colors: [roles.gray, roles.secondary, roles.primary, roles.beta],
      }),
    },
  ),
  singleChart(
    { id: "stacked-groups-bar-chart", title: "Stacked with Groups", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Dataset 1", group: "group-1", data: [12, -19, 14, -15] },
        { name: "Dataset 2", group: "group-1", data: [-10, 19, -15, -8] },
        { name: "Dataset 3", group: "group-2", data: [-10, 19, -15, -8] },
      ],
      buildOptions: (roles) => ({
        ...columnBase(roles, FOUR_MONTHS),
        chart: { stacked: true },
        plotOptions: { bar: { columnWidth: WIDE_COLUMN, borderRadius: 0 } },
        colors: [roles.gamma, roles.primary, roles.gray],
      }),
    },
  ),
  singleChart(
    { id: "vertical-bar-chart", title: "Vertical", height: CHART_HEIGHT },
    {
      type: "bar",
      series: [
        { name: "Dataset 1", data: [4, 4, 5, 6, 8, 5, 4, 6, 8, 5] },
        { name: "Dataset 2", data: [3, 5, 4, 7, 6, 5, 6, 7, 5, 4] },
        { name: "Dataset 3", data: [5, 3, 6, 4, 7, 6, 5, 4, 6, 7] },
      ],
      buildOptions: (roles) => ({
        ...columnBase(roles, TEN),
        plotOptions: { bar: { columnWidth: THIN_COLUMN, borderRadius: BAR_RADIUS } },
        colors: [roles.gamma, roles.primary, roles.secondary],
        legend: legendTop(roles),
      }),
    },
  ),
];

