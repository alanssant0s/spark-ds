import type { ApexOptions } from "apexcharts";
import type { ChartRoles } from "./chartRoles";
import { withAlpha } from "./chartRoles";
import { createSeededRandom, randomIntBetween } from "./seeded";
import { LEGEND_HIDDEN, legendTop, valueYAxis } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const QUARTET_PANEL_HEIGHT = 300;
const PUNCH_CARD_HEIGHT = 450;
const MARKER_SIZE = 5;
const BASIC_X_MAX = 15;
const BASIC_X_TICKS = 5;
const BUBBLE_X_MAX = 60_000;
const BUBBLE_Y_MIN = 60;
const BUBBLE_Y_MAX = 90;
const BUBBLE_MAX_RADIUS = 38;
const REGRESSION_LINE_WIDTH = 1;
const BUBBLE_ALPHA = 0.7;
const THOUSAND = 1000;
const BUBBLE_SEED = 1990;
const PUNCH_CARD_SEED = 24;
const HOURS_PER_DAY = 24;
const MAX_PUNCH_VALUE = 9;
const GDP_MIN = 5_000_000;
const GDP_SPREAD = 1_000_000_000;
const PER_CAPITA_MIN = 5000;
const PER_CAPITA_SPREAD = 50_000;
const LIFE_MIN = 60;
const LIFE_SPREAD = 30;
const PUNCH_SCALE = 3;

const BASIC_SCATTER: Array<[number, number]> = [
  [10, 8.04], [8.07, 6.95], [13, 7.58], [9.05, 8.81], [11, 8.33], [14, 7.66], [13.4, 6.81],
  [10, 6.33], [14, 8.96], [12.5, 6.82], [9.15, 7.2], [11.5, 7.2], [3.03, 4.23], [12.2, 7.83],
  [2.02, 4.47], [1.05, 3.33], [4.05, 4.96], [6.03, 7.24], [12, 6.26], [12, 8.84], [7.08, 5.82], [5.02, 5.68],
];

const QUARTET: ReadonlyArray<{ title: string; points: Array<[number, number]> }> = [
  { title: "I", points: [[10, 8.04], [8, 6.95], [13, 7.58], [9, 8.81], [11, 8.33], [14, 9.96], [6, 7.24], [4, 4.26], [12, 10.84], [7, 4.82], [5, 5.68]] },
  { title: "II", points: [[10, 9.14], [8, 8.14], [13, 8.74], [9, 8.77], [11, 9.26], [14, 8.1], [6, 6.13], [4, 3.1], [12, 9.13], [7, 7.26], [5, 4.74]] },
  { title: "III", points: [[10, 7.46], [8, 6.77], [13, 12.74], [9, 7.11], [11, 7.81], [14, 8.84], [6, 6.08], [4, 5.39], [12, 8.15], [7, 6.42], [5, 5.73]] },
  { title: "IV", points: [[8, 6.58], [8, 5.76], [8, 7.71], [8, 8.84], [8, 8.47], [8, 7.04], [8, 5.25], [19, 12.5], [8, 5.56], [8, 7.91], [8, 6.89]] },
];
const QUARTET_LINE_START: [number, number] = [0, 3];
const QUARTET_LINE_END: [number, number] = [20, 13];
const QUARTET_X_MAX = 20;
const QUARTET_Y_MAX = 15;
const QUARTET_COLORS = (roles: ChartRoles): string[] => [roles.primary, roles.alpha, roles.gamma, roles.beta];
const QUARTET_LABEL = "y = 0.5 * x + 3";

const COUNTRIES = [
  "Australia", "Canada", "China", "Finland", "France", "Germany", "India", "Japan",
  "South Korea", "New Zealand", "Norway", "Poland", "Russia", "United Kingdom", "United States",
];

const HOUR_LABELS = ["12am", "1am", "2am", "3am", "4am", "5am", "6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm", "10pm", "11pm"];
const PUNCH_DAYS = ["Saturday", "Friday", "Thursday", "Wednesday", "Tuesday", "Monday", "Sunday"];

type BubblePoint = { x: number; y: number; z: number; country: string };

/** Países com renda per capita, expectativa de vida e PIB determinísticos para um ano. */
function bubbleYear(seedOffset: number): BubblePoint[] {
  const random = createSeededRandom(BUBBLE_SEED + seedOffset);
  return COUNTRIES.map((country) => ({
    x: randomIntBetween(random, PER_CAPITA_MIN, PER_CAPITA_MIN + PER_CAPITA_SPREAD),
    y: randomIntBetween(random, LIFE_MIN, LIFE_MIN + LIFE_SPREAD),
    z: randomIntBetween(random, GDP_MIN, GDP_MIN + GDP_SPREAD),
    country,
  }));
}

const bubbleSeries = (name: string, points: BubblePoint[]) => ({
  name,
  data: points.map((point) => ({ x: point.x, y: point.y, z: point.z })),
});

const punchCardData = (): Array<{ x: number; y: number; z: number }> => {
  const random = createSeededRandom(PUNCH_CARD_SEED);
  return PUNCH_DAYS.flatMap((_, dayIndex) =>
    Array.from({ length: HOURS_PER_DAY }, (__, hour) => ({
      x: hour,
      y: dayIndex,
      z: randomIntBetween(random, 0, MAX_PUNCH_VALUE) * PUNCH_SCALE + PUNCH_SCALE,
    })),
  );
};

const gridDefaults = (roles: ChartRoles): ApexOptions => ({
  legend: LEGEND_HIDDEN,
  yaxis: valueYAxis(roles),
  xaxis: { tickAmount: 8, labels: { style: { colors: roles.text } }, axisTicks: { show: false } },
});

export const echartScatterCharts: ChartDefinition[] = [
  singleChart(
    { id: "echart-scatter-basic", title: "Scatter Chart", height: CHART_HEIGHT },
    {
      type: "scatter",
      series: [{ name: "Value", data: BASIC_SCATTER }],
      buildOptions: (roles) => ({
        ...gridDefaults(roles),
        colors: [roles.beta],
        markers: { size: MARKER_SIZE },
        xaxis: { type: "numeric", min: 0, max: BASIC_X_MAX, tickAmount: BASIC_X_TICKS, labels: { style: { colors: roles.text } } },
        yaxis: { min: 0, tickAmount: 5, labels: { formatter: (value: number) => value.toFixed(0), style: { colors: roles.text } } },
      }),
    },
  ),
  singleChart(
    { id: "echart-bubble-chart", title: "Bubble Chart", height: CHART_HEIGHT },
    {
      type: "bubble",
      series: [bubbleSeries("1990", bubbleYear(0)), bubbleSeries("2015", bubbleYear(1))],
      buildOptions: (roles) => ({
        colors: [withAlpha(roles.primary, BUBBLE_ALPHA), withAlpha(roles.gamma, BUBBLE_ALPHA)],
        title: {
          text: "1990 and 2015 have per capita and GDP",
          align: "left",
          style: { fontSize: "12px", fontWeight: 500, color: roles.text },
        },
        legend: { ...legendTop(roles), horizontalAlign: "right" },
        fill: { opacity: BUBBLE_ALPHA },
        plotOptions: { bubble: { minBubbleRadius: 4, maxBubbleRadius: BUBBLE_MAX_RADIUS } },
        xaxis: {
          type: "numeric",
          min: 0,
          max: BUBBLE_X_MAX,
          tickAmount: 6,
          labels: { formatter: (value: string) => `${Number(value) / THOUSAND}k`, style: { colors: roles.text } },
        },
        yaxis: { min: BUBBLE_Y_MIN, max: BUBBLE_Y_MAX, tickAmount: 6, labels: { formatter: (value: number) => value.toFixed(0), style: { colors: roles.text } } },
      }),
    },
  ),
  {
    id: "echart-quartet-scatter",
    title: "Quartet Scatter Chart",
    wide: true,
    caption: "Anscombe's quartet",
    height: QUARTET_PANEL_HEIGHT,
    panelColumns: 2,
    panels: QUARTET.map((panel, index) => ({
      type: "line" as const,
      series: [
        { name: panel.title, type: "scatter", data: panel.points },
        { name: QUARTET_LABEL, type: "line", data: [QUARTET_LINE_START, QUARTET_LINE_END] },
      ],
      buildOptions: (roles: ChartRoles): ApexOptions => ({
        colors: [QUARTET_COLORS(roles)[index], QUARTET_COLORS(roles)[index]],
        legend: LEGEND_HIDDEN,
        stroke: { width: [0, REGRESSION_LINE_WIDTH], curve: "straight" },
        markers: { size: [MARKER_SIZE, 0] },
        xaxis: { type: "numeric", min: 0, max: QUARTET_X_MAX, tickAmount: 5, labels: { style: { colors: roles.text } } },
        yaxis: { min: 0, max: QUARTET_Y_MAX, tickAmount: 5, labels: { formatter: (value: number) => value.toFixed(0), style: { colors: roles.text } } },
      }),
    })),
  },
  singleChart(
    { id: "echart-single-axis-scatter", title: "Single Axis Scatter chart", height: PUNCH_CARD_HEIGHT, wide: true },
    {
      type: "bubble",
      series: [{ name: "Punch Card", data: punchCardData() }],
      buildOptions: (roles) => ({
        colors: [roles.primary],
        legend: LEGEND_HIDDEN,
        fill: { opacity: 1 },
        plotOptions: { bubble: { minBubbleRadius: 2, maxBubbleRadius: 16 } },
        xaxis: {
          type: "numeric",
          min: -1,
          max: HOURS_PER_DAY,
          tickAmount: HOURS_PER_DAY + 1,
          labels: {
            rotate: -45,
            formatter: (value: string) => HOUR_LABELS[Number(value)] ?? "",
            style: { colors: roles.text },
          },
        },
        yaxis: {
          min: -1,
          max: PUNCH_DAYS.length,
          tickAmount: PUNCH_DAYS.length + 1,
          labels: { formatter: (value: number) => PUNCH_DAYS[value] ?? "", style: { colors: roles.text } },
        },
        tooltip: { x: { formatter: (value: number) => HOUR_LABELS[value] ?? String(value) } },
      }),
    },
  ),
];
