import type { ApexOptions } from "apexcharts";
import { withAlpha, type ChartRoles } from "./chartRoles";
import { categoryXAxis, LEGEND_HIDDEN, legendTop, valueYAxis } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const DEFAULT_LINE_WIDTH = 3;
const THIN_LINE_WIDTH = 2;
const HAIRLINE_WIDTH = 1.5;
const SOFT_FILL = 0.2;
const DASH = 5;
const POINT_SIZES = [10, 8, 9];

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TWELVE = [...Array.from({ length: 12 }, (_, index) => String(index + 1)), ""];
const SEVEN_MONTHS = ["Jan", "Feb", "March", "April", "May", "June", "July"];
const SIX_DAYS = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6"];
const SEGMENT_MONTHS = SEVEN_MONTHS;

/** Linha com `NaN` (lacuna) na 7ª posição, como no "Interpolation" do Chart.js. */
const withGap = (values: number[]): Array<number | null> => values.map((value) => (Number.isNaN(value) ? null : value));

const SEGMENT_POINTS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 0, y: 65 },
  { x: 1, y: 59 },
  { x: 3, y: 48 },
  { x: 4, y: 56 },
  { x: 5, y: 57 },
  { x: 6, y: 40 },
];
/** Índices (em `SEGMENT_POINTS`) cujo segmento de chegada desce: o original pinta de vermelho. */
const DESCENDING_POINT_INDEXES = SEGMENT_POINTS.flatMap((point, index) =>
  index > 0 && point.y < SEGMENT_POINTS[index - 1].y ? [index] : [],
);

const lineBase = (roles: ChartRoles, categories: readonly string[]): ApexOptions => ({
  stroke: { curve: "smooth", width: DEFAULT_LINE_WIDTH },
  markers: { size: 3, strokeWidth: 0 },
  legend: legendTop(roles),
  xaxis: categoryXAxis(categories, roles),
  yaxis: valueYAxis(roles),
});

export const chartjsLineCharts: ChartDefinition[] = [
  singleChart(
    { id: "basic-line-chart", title: "Basic Line", height: CHART_HEIGHT },
    {
      type: "area",
      series: [
        { name: "Fully Rounded", data: [32, 42, 42, 62, 52, 75, 62] },
        { name: "Small Radius", data: [42, 58, 66, 93, 82, 105, 92] },
      ],
      buildOptions: (roles) => ({
        ...lineBase(roles, WEEK),
        colors: [roles.gray, roles.primary],
        stroke: { curve: ["straight", "smooth"], width: [THIN_LINE_WIDTH, DEFAULT_LINE_WIDTH], dashArray: [0, DASH] },
        fill: { type: "solid", opacity: SOFT_FILL },
        markers: { size: 0 },
        legend: LEGEND_HIDDEN,
      }),
    },
  ),
  singleChart(
    { id: "interpolation-chart", title: "Interpolation", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Revenue Growth", data: withGap([0, 10, 25, 40, 55, 70, NaN, 90, 80, 100, 85, 95, 110]) },
        { name: "User Engagement", data: withGap([5, 15, 30, 45, 50, 65, NaN, 75, 70, 95, 90, 85, 100]) },
        { name: "Conversion Rate", data: withGap([2, 8, 20, 30, 40, 55, NaN, 60, 55, 75, 70, 65, 80]) },
      ],
      buildOptions: (roles) => ({
        ...lineBase(roles, TWELVE),
        colors: [roles.primary, roles.beta, roles.gray],
      }),
    },
  ),
  singleChart(
    { id: "multi-axes-chart", title: "Multi-Axes", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Date One", data: [12, -19, 14, -15, 18, -14, -7] },
        { name: "Data Two", data: [-10, 19, -15, -8, -17, 12, 8] },
      ],
      buildOptions: (roles) => ({
        ...lineBase(roles, SEVEN_MONTHS),
        colors: [roles.gamma, roles.gray],
        stroke: { curve: "smooth", width: HAIRLINE_WIDTH },
        markers: { size: 0 },
        yaxis: [
          { seriesName: "Date One", labels: { style: { colors: roles.text } } },
          { seriesName: "Data Two", opposite: true, labels: { style: { colors: roles.text } } },
        ],
      }),
    },
  ),
  singleChart(
    { id: "point-styling-chart", title: "Point Styling", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Dataset 1", data: [12, -19, 14, -15, 14, -8] },
        { name: "Dataset 2", data: [-10, 15, -12, 18, -8, 10] },
        { name: "Dataset 3", data: [5, -5, 10, -10, 7, -3] },
      ],
      buildOptions: (roles) => ({
        ...lineBase(roles, SIX_DAYS),
        colors: [roles.primary, roles.gray, roles.beta],
        stroke: { curve: "straight", width: THIN_LINE_WIDTH },
        markers: {
          size: POINT_SIZES,
          shape: ["circle", "square", "triangle"],
          colors: [withAlpha(roles.primary, SOFT_FILL), withAlpha(roles.gray, SOFT_FILL), withAlpha(roles.beta, SOFT_FILL)],
          strokeColors: [roles.primary, roles.text, roles.beta],
          strokeWidth: THIN_LINE_WIDTH,
        },
      }),
    },
  ),
  singleChart(
    { id: "line-segment-chart", title: "Line Segment", height: CHART_HEIGHT },
    {
      type: "line",
      series: [
        { name: "Dataset 1", data: SEGMENT_POINTS.map((point) => ({ x: point.x, y: point.y })) },
        {
          name: "Gap",
          data: [
            { x: 1, y: 59 },
            { x: 3, y: 48 },
          ],
        },
      ],
      buildOptions: (roles) => ({
        ...lineBase(roles, SEGMENT_MONTHS),
        colors: [roles.dark, withAlpha(roles.dark, 0.4)],
        stroke: { curve: "straight", width: THIN_LINE_WIDTH, dashArray: [0, 6] },
        markers: {
          size: 3,
          strokeWidth: 0,
          discrete: DESCENDING_POINT_INDEXES.map((dataPointIndex) => ({
            seriesIndex: 0,
            dataPointIndex,
            fillColor: roles.beta,
            strokeColor: roles.beta,
            size: 4,
          })),
        },
        xaxis: {
          type: "numeric",
          min: 0,
          max: SEVEN_MONTHS.length - 1,
          tickAmount: SEVEN_MONTHS.length - 1,
          labels: { formatter: (value: string) => SEVEN_MONTHS[Math.round(Number(value))] ?? "", style: { colors: roles.text } },
        },
      }),
    },
  ),
];
