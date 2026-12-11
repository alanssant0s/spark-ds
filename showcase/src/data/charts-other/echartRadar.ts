import type { ApexOptions } from "apexcharts";
import { colorRamp, withAlpha, type ChartRoles } from "./chartRoles";
import { legendBottom, LEGEND_HIDDEN } from "./shared";
import { singleChart, type ChartDefinition, type ChartPanel } from "./types";

const CHART_HEIGHT = 300;
const PERCENT_MAX = 100;
const FILL_OPACITY = 0.5;
const OUTLINE_WIDTH = 2;
const YEAR_SERIES_COUNT = 28;
const YEAR_BASE = 2000;
const THIN_LINE = 1;

type Indicator = { name: string; max: number };

const BUDGET_INDICATORS: Indicator[] = [
  { name: "Sales", max: 6500 },
  { name: "Administration", max: 16000 },
  { name: "Information Technology", max: 30000 },
  { name: "Customer Support", max: 38000 },
  { name: "Development", max: 52000 },
  { name: "Marketing", max: 25000 },
];
const ALLOCATED_BUDGET = [4200, 3000, 20000, 35000, 50000, 18000];
const ACTUAL_SPENDING = [5000, 14000, 28000, 26000, 42000, 21000];

const BROWSER_INDICATORS = ["IE8-", "IE9+", "Safari", "Firefox", "Chrome"];

const CUSTOM_LEFT_INDICATORS: Indicator[] = [
  { name: "Indicator1", max: 100 },
  { name: "Indicator2", max: 8 },
  { name: "Indicator3", max: 0.4 },
  { name: "Indicator4", max: 100 },
  { name: "Indicator5", max: 2000 },
];
const CUSTOM_LEFT_SERIES = [
  { name: "Data A", value: [100, 8, 0.4, 80, 2000] },
  { name: "Data B", value: [60, 5, 0.3, 100, 1500] },
];
const CUSTOM_RIGHT_INDICATORS: Indicator[] = [
  { name: "Indicator1", max: 150 },
  { name: "Indicator2", max: 150 },
  { name: "Indicator3", max: 150 },
  { name: "Indicator4", max: 120 },
  { name: "Indicator5", max: 108 },
  { name: "Indicator6", max: 72 },
];
const CUSTOM_RIGHT_SERIES = [
  { name: "Data C", value: [120, 118, 130, 100, 99, 70] },
  { name: "Data D", value: [100, 93, 50, 90, 70, 60] },
];

const MULTIPLE_RADARS: ReadonlyArray<{ indicators: Indicator[]; series: ReadonlyArray<{ name: string; value: number[] }> }> = [
  {
    indicators: ["Brand", "Content", "Usability", "Function"].map((name) => ({ name, max: PERCENT_MAX })),
    series: [{ name: "A Software", value: [60, 73, 85, 40] }],
  },
  {
    indicators: ["Look", "Photo", "System", "Performance", "Screen"].map((name) => ({ name, max: PERCENT_MAX })),
    series: [
      { name: "A Phone", value: [85, 90, 90, 95, 95] },
      { name: "Another Phone", value: [95, 80, 95, 90, 93] },
    ],
  },
  {
    indicators: Array.from({ length: 12 }, (_, index) => ({ name: `${index + 1}月`, max: PERCENT_MAX })),
    series: [
      { name: "Precipitation", value: [2.6, 5.9, 9, 26.4, 28.7, 70.7, 75.6, 82.2, 48.7, 18.8, 6, 2.3] },
      { name: "Evaporation", value: [2, 4.9, 7, 23.2, 25.6, 76.7, 35.6, 62.2, 32.6, 20, 6.4, 3.3] },
    ],
  },
];

/** Cada indicador do ECharts tem seu próprio `max`; o Apex usa uma escala só, então normalizamos em %. */
function normalise(values: readonly number[], indicators: readonly Indicator[]): number[] {
  return values.map((value, index) => Number(((value / indicators[index].max) * PERCENT_MAX).toFixed(1)));
}

/** Tooltip do radar normalizado: mostra o valor original e o limite do indicador. */
function rawValueTooltip(
  seriesValues: ReadonlyArray<readonly number[]>,
): ApexOptions["tooltip"] {
  return {
    y: {
      formatter: (_value: number, details?: { seriesIndex: number; dataPointIndex: number }) =>
        details ? String(seriesValues[details.seriesIndex][details.dataPointIndex]) : String(_value),
    },
  };
}

const radarBase = (roles: ChartRoles): ApexOptions => ({
  yaxis: { show: false, min: 0, max: PERCENT_MAX },
  stroke: { width: OUTLINE_WIDTH },
  fill: { opacity: FILL_OPACITY },
  markers: { size: 0 },
  plotOptions: {
    radar: { polygons: { strokeColors: roles.hairline, connectorColors: roles.hairline, fill: { colors: [withAlpha(roles.gray, FILL_OPACITY), "transparent"] } } },
  },
  xaxis: { labels: { style: { colors: Array(12).fill(roles.text) } } },
});

const yearSeries = (): Array<{ name: string; data: number[] }> =>
  Array.from({ length: YEAR_SERIES_COUNT }, (_, offset) => {
    const step = offset + 1;
    return {
      name: String(step + YEAR_BASE),
      data: [(40 - step) * 10, (38 - step) * 4 + 60, step * 5 + 10, step * 9, (step * step) / 2],
    };
  });

function radarPanel(
  indicators: readonly Indicator[],
  series: ReadonlyArray<{ name: string; value: number[] }>,
  colors: (roles: ChartRoles) => string[],
  withLegend: boolean,
): ChartPanel {
  return {
    type: "radar",
    series: series.map((entry) => ({ name: entry.name, data: normalise(entry.value, indicators) })),
    buildOptions: (roles) => ({
      ...radarBase(roles),
      colors: colors(roles),
      xaxis: { categories: indicators.map((indicator) => indicator.name), labels: { style: { colors: Array(indicators.length).fill(roles.text) } } },
      legend: withLegend ? legendBottom(roles) : LEGEND_HIDDEN,
      tooltip: rawValueTooltip(series.map((entry) => entry.value)),
    }),
  };
}

export const echartRadarCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-basic-radar", title: "Basic Radar Chart", height: CHART_HEIGHT },
    radarPanel(
      BUDGET_INDICATORS,
      [
        { name: "Allocated Budget", value: ALLOCATED_BUDGET },
        { name: "Actual Spending", value: ACTUAL_SPENDING },
      ],
      (roles) => [roles.primary, roles.secondary],
      true,
    ),
  ),
  singleChart(
    { id: "chart-radar1", title: "Proportion of Browsers", height: CHART_HEIGHT },
    {
      type: "radar",
      series: yearSeries(),
      buildOptions: (roles) => ({
        ...radarBase(roles),
        colors: colorRamp(roles.alpha, roles.beta, YEAR_SERIES_COUNT),
        stroke: { width: THIN_LINE },
        fill: { opacity: 0 },
        xaxis: { categories: BROWSER_INDICATORS, labels: { style: { colors: Array(BROWSER_INDICATORS.length).fill(roles.text) } } },
        yaxis: { show: false, min: 0 },
        legend: LEGEND_HIDDEN,
      }),
    },
  ),
  {
    id: "chart-radar2",
    title: "Customized Radar Chart",
    wide: true,
    height: CHART_HEIGHT,
    panelColumns: 2,
    panels: [
      radarPanel(CUSTOM_LEFT_INDICATORS, CUSTOM_LEFT_SERIES, (roles) => [roles.gamma, roles.beta], true),
      radarPanel(CUSTOM_RIGHT_INDICATORS, CUSTOM_RIGHT_SERIES, (roles) => [roles.secondary, roles.primary], true),
    ],
  },
  {
    id: "chart-radar3",
    title: "Multiple Radar Chart",
    wide: true,
    height: CHART_HEIGHT,
    panelColumns: 3,
    panels: MULTIPLE_RADARS.map((radar, index) =>
      radarPanel(radar.indicators, radar.series.map((entry) => ({ ...entry })), (roles) => [[roles.primary], [roles.primary, roles.beta], [roles.alpha, roles.gamma]][index], true),
    ),
  },
];
