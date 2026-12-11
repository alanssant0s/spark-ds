import type { ApexOptions } from "apexcharts";
import type { ChartRoles } from "./chartRoles";
import { seededInts } from "./seeded";
import { categoryXAxis, LEGEND_HIDDEN, legendTop, MONTHS_SHORT, valueYAxis } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const WAVE_SEED = 1234;
const WAVE_POINTS = 8;
const BASIC_FILL = 0.3;
const SOFT_FILL = 0.2;
const FAINT_FILL = 0.1;

const SIGNUP_MONTHS = MONTHS_SHORT.slice(0, 9);
const HALF_YEAR = ["Jan", "Feb", "March", "April", "May", "June"];
const INDEX_LABELS = ["0", "1", "2", "3", "4", "5", "6", "7"];

const base = (roles: ChartRoles, categories: readonly string[]): ApexOptions => ({
  stroke: { curve: "smooth", width: 2 },
  markers: { size: 0 },
  xaxis: categoryXAxis(categories, roles),
  yaxis: valueYAxis(roles),
  legend: LEGEND_HIDDEN,
});

const waves = () => [
  { name: "Wave A1", data: seededInts(WAVE_SEED, WAVE_POINTS, 60, 90) },
  { name: "Wave A2", data: seededInts(WAVE_SEED + 1, WAVE_POINTS, 40, 65) },
  { name: "Wave B1", data: seededInts(WAVE_SEED + 2, WAVE_POINTS, 30, 55) },
  { name: "Wave B2", data: seededInts(WAVE_SEED + 3, WAVE_POINTS, 15, 35) },
];

export const chartjsAreaCharts: ChartDefinition[] = [
  singleChart(
    { id: "basic-area-chart", title: "Basic Area", height: CHART_HEIGHT },
    {
      type: "area",
      series: [{ name: "User Signups", data: [120, 150, 180, 210, 190, 230, 250, 270, 300] }],
      buildOptions: (roles) => ({
        ...base(roles, SIGNUP_MONTHS),
        colors: [roles.primary],
        fill: { type: "solid", opacity: BASIC_FILL },
      }),
    },
  ),
  singleChart(
    { id: "different-dataset-area-chart", title: "Different Dataset", height: CHART_HEIGHT },
    {
      type: "area",
      series: [
        { name: "Current Month", data: [50, 42, 38, 35, 40, 50, 48, 47] },
        { name: "Past Month", data: [60, 55, 50, 45, 50, 58, 55, 53] },
      ],
      buildOptions: (roles) => ({
        ...base(roles, INDEX_LABELS),
        colors: [roles.secondary, roles.gray],
        stroke: { curve: "smooth", width: 1 },
        fill: { type: "solid", opacity: SOFT_FILL },
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "stacked-area-chart", title: "Stacked", height: CHART_HEIGHT },
    {
      type: "area",
      series: waves(),
      buildOptions: (roles) => ({
        ...base(roles, INDEX_LABELS),
        colors: [roles.gray, roles.secondary, roles.primary, roles.beta],
        stroke: { curve: "smooth", width: [2, 1, 2, 1] },
        fill: { type: "solid", opacity: [SOFT_FILL, FAINT_FILL, SOFT_FILL, FAINT_FILL] },
        legend: legendTop(roles),
      }),
    },
  ),
  singleChart(
    { id: "boundaries-area-chart", title: "Boundaries", height: CHART_HEIGHT },
    {
      type: "line",
      series: [{ name: "Fully Rounded", data: [12.5, -19.4, 14.3, -15, 10.8, -10.5] }],
      buildOptions: (roles) => ({
        ...base(roles, HALF_YEAR),
        colors: [roles.primary],
        stroke: { curve: "straight", width: 2 },
        markers: { size: 3, strokeWidth: 0 },
      }),
    },
  ),
  singleChart(
    { id: "draw-time-chart", title: "Draw Time", height: CHART_HEIGHT },
    {
      type: "area",
      series: [
        { name: "Fully Rounded", data: [10, 20, 15, 35, 38, 24] },
        { name: "Small Radius", data: [24, 38, 35, 15, 20, 10] },
      ],
      buildOptions: (roles) => ({
        ...base(roles, HALF_YEAR),
        colors: [roles.gray, roles.beta],
        stroke: { curve: "straight", width: 2 },
        fill: { type: "solid", opacity: [BASIC_FILL, 0] },
        markers: { size: 3, strokeWidth: 0 },
      }),
    },
  ),
];

