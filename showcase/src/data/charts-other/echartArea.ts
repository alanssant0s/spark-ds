import type { ApexOptions } from "apexcharts";
import type { ChartRoles } from "./chartRoles";
import {
  MARKER_MAX_SERIES,
  MARKER_MIN_SERIES,
  STACKED_PRODUCT_SERIES,
  STEP_SERIES,
  markerAnnotations,
} from "./echartLine";
import { categoryXAxis, dailyRandomWalk, LEGEND_HIDDEN, legendTop, lineMarkers, valueYAxis, WEEKDAYS_LONG, WEEKDAYS_SHORT } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const BASIC_AREA_AXIS_MAX = 210;
const CHART_HEIGHT = 300;
const LINE_WIDTH = 2;
const THICK_LINE_WIDTH = 3;
const AREA_OPACITY = 0.2;
const SMALL_MARKER = 6;
const LARGE_MARKER = 5;
const DYNAMIC_SEED = 20231003;
const DYNAMIC_START_UTC = Date.UTC(2023, 9, 3);
const DYNAMIC_POINTS = 120;
const DYNAMIC_SPREAD = 10;

const areaBase = (roles: ChartRoles): ApexOptions => ({
  stroke: { curve: "straight", width: LINE_WIDTH },
  fill: { type: "solid", opacity: AREA_OPACITY },
  legend: LEGEND_HIDDEN,
  xaxis: categoryXAxis(WEEKDAYS_SHORT, roles),
  yaxis: valueYAxis(roles),
  colors: [roles.primary],
});

export const echartAreaCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-line", title: "Area Chart", height: CHART_HEIGHT },
    {
      type: "area",
      series: [{ name: "Value", data: [150, 180, 120, 190, 110, 170, 130] }],
      hollowMarkers: true,
      buildOptions: (roles) => ({
        ...areaBase(roles),
        markers: lineMarkers(SMALL_MARKER),
        yaxis: { min: 0, max: BASIC_AREA_AXIS_MAX, tickAmount: 7, labels: { style: { colors: roles.text } } },
      }),
    },
  ),
  singleChart(
    { id: "chart-line-stacked", title: "Stacked Area Chart", height: CHART_HEIGHT },
    {
      type: "area",
      series: STACKED_PRODUCT_SERIES.map((entry) => ({ ...entry })),
      buildOptions: (roles) => ({
        ...areaBase(roles),
        chart: { stacked: true },
        colors: [roles.delta, roles.alpha, roles.beta, roles.gamma, roles.primary],
        xaxis: categoryXAxis(WEEKDAYS_LONG, roles),
        markers: lineMarkers(SMALL_MARKER),
      }),
    },
  ),
  singleChart(
    { id: "chart-line-marker", title: "Area with Marker", height: CHART_HEIGHT },
    {
      type: "area",
      series: [
        { name: "Max", data: MARKER_MAX_SERIES },
        { name: "Min", data: MARKER_MIN_SERIES },
      ],
      buildOptions: (roles) => ({
        ...areaBase(roles),
        colors: [roles.primary, roles.beta],
        xaxis: categoryXAxis(WEEKDAYS_LONG, roles),
        markers: lineMarkers(LARGE_MARKER),
        annotations: markerAnnotations(roles),
      }),
    },
  ),
  singleChart(
    { id: "chart-dynamic-line", title: "Dynamic Area", height: CHART_HEIGHT },
    {
      type: "area",
      series: [
        {
          name: "Fake Data",
          data: dailyRandomWalk(DYNAMIC_SEED, DYNAMIC_START_UTC, DYNAMIC_POINTS, DYNAMIC_SPREAD),
        },
      ],
      buildOptions: (roles) => ({
        ...areaBase(roles),
        colors: [roles.zeta],
        stroke: { curve: "straight", width: THICK_LINE_WIDTH },
        xaxis: { type: "datetime", labels: { style: { colors: roles.text } }, axisTicks: { show: false } },
        markers: { size: 0 },
        tooltip: { x: { format: "d MMMM, yyyy" } },
      }),
    },
  ),
  singleChart(
    { id: "chart-step-line", title: "Step Area", height: CHART_HEIGHT },
    {
      type: "area",
      series: STEP_SERIES.map((entry) => ({ ...entry })),
      buildOptions: (roles) => ({
        ...areaBase(roles),
        colors: [roles.zeta, roles.beta, roles.alpha],
        stroke: { curve: "stepline", width: LINE_WIDTH },
        fill: { type: "solid", opacity: [AREA_OPACITY, AREA_OPACITY, 0] },
        legend: legendTop(roles),
      }),
    },
  ),
];
