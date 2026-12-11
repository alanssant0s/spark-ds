import type { ApexOptions } from "apexcharts";
import { colorRamp, sampleRamp, type ChartRoles } from "./chartRoles";
import { LEGEND_HIDDEN, WEEKDAYS_SHORT } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const CELL_GAP = 3;
const VALUE_MIN = 5;
const VALUE_MAX = 10;
const HALF_STEP = 0.5;
const NOISE_COLUMNS = 64;
const NOISE_ROWS = 32;
const NOISE_X_PERIOD = 6;
const NOISE_Y_PERIOD = 4;
const NOISE_BUCKETS = 16;
const NOISE_LABEL_TICKS = 10;
const BASIC_VALUE_COUNT = VALUE_MAX - VALUE_MIN + 1;

export const HOUR_BLOCKS = ["12a", "2a", "4a", "6a", "8a", "10a", "12p", "2p", "4p", "6p", "8p", "10p"];

/** Matriz [dia][bloco de 2h] com os valores do ECharts. */
export const WEEK_HEATMAP: number[][] = [
  [6, 7, 5, 8, 9, 6, 7, 8, 5, 7, 6, 9],
  [7, 8, 6, 9, 10, 6, 5, 8, 7, 6, 5, 9],
  [8, 6, 9, 7, 10, 8, 6, 9, 5, 6, 7, 10],
  [5, 6, 8, 9, 6, 7, 8, 9, 10, 6, 7, 5],
  [9, 10, 8, 6, 7, 9, 8, 5, 6, 10, 7, 9],
  [6, 7, 9, 8, 5, 6, 10, 9, 7, 6, 8, 10],
  [5, 6, 7, 6, 8, 9, 6, 7, 5, 8, 9, 7],
];

const weekSeries = (dayLabels: readonly string[]) =>
  WEEK_HEATMAP.map((row, dayIndex) => ({
    name: dayLabels[dayIndex],
    data: row.map((value, hourIndex) => ({ x: HOUR_BLOCKS[hourIndex], y: value })),
  }));

/** Campo contínuo suave e determinístico, no lugar do ruído de Perlin (20 mil pontos) do original. */
export function noiseValue(column: number, row: number): number {
  const wave = Math.sin(column / NOISE_X_PERIOD) * Math.cos(row / NOISE_Y_PERIOD);
  const ripple = Math.sin((column + row) / (NOISE_X_PERIOD * 1.7));
  return Math.min(1, Math.max(0, 0.5 + 0.32 * wave + 0.18 * ripple));
}

const noiseSeries = () =>
  Array.from({ length: NOISE_ROWS }, (_, row) => ({
    name: String(row),
    data: Array.from({ length: NOISE_COLUMNS }, (__, column) => ({
      x: String(column),
      y: Number(noiseValue(column, row).toFixed(3)),
    })),
  }));

const heatmapBase = (roles: ChartRoles): ApexOptions => ({
  dataLabels: { enabled: false },
  fill: { opacity: 1 },
  stroke: { width: CELL_GAP, colors: ["transparent"] },
  xaxis: { labels: { style: { colors: roles.text } }, axisTicks: { show: false } },
  yaxis: { labels: { style: { colors: roles.text } } },
});

export const echartHeatmapCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-heatmap", title: "Basic Heatmap Chart", height: CHART_HEIGHT },
    {
      type: "heatmap",
      series: weekSeries(WEEKDAYS_SHORT),
      buildOptions: (roles) => ({
        ...heatmapBase(roles),
        dataLabels: { enabled: true, style: { colors: [roles.gray], fontWeight: 500 } },
        stroke: { width: 1, colors: [roles.gray] },
        legend: LEGEND_HIDDEN,
        plotOptions: {
          heatmap: {
            radius: 0,
            // O ECharts usa um `visualMap` contínuo (rosa → azul → verde); aqui, um degrau por valor inteiro.
            colorScale: {
              ranges: Array.from({ length: BASIC_VALUE_COUNT }, (_, index) => ({
                from: VALUE_MIN + index - HALF_STEP,
                to: VALUE_MIN + index + HALF_STEP,
                color: sampleRamp([roles.beta, roles.primary, roles.alpha], index / (BASIC_VALUE_COUNT - 1)),
                name: String(VALUE_MIN + index),
              })),
            },
          },
        },
      }),
    },
  ),
  singleChart(
    { id: "chart-heatmap3", title: "Heatmap Chart", height: CHART_HEIGHT },
    {
      type: "heatmap",
      series: weekSeries(WEEKDAYS_SHORT),
      buildOptions: (roles) => {
        const shades = colorRamp(roles.primary, roles.alpha, VALUE_MAX - VALUE_MIN + 1);
        return {
          ...heatmapBase(roles),
          dataLabels: { enabled: true, style: { colors: [roles.gray], fontWeight: 500 } },
          legend: LEGEND_HIDDEN,
          plotOptions: {
            heatmap: {
              radius: 4,
              colorScale: {
                ranges: shades.map((color, index) => ({
                  from: VALUE_MIN + index - HALF_STEP,
                  to: VALUE_MIN + index + HALF_STEP,
                  color,
                  name: String(VALUE_MIN + index),
                })),
              },
            },
          },
        };
      },
    },
  ),
  singleChart(
    { id: "chart-heatmap4", title: "Heatmap - 20K Data Chart", height: CHART_HEIGHT },
    {
      type: "heatmap",
      series: noiseSeries(),
      buildOptions: (roles) => {
        const palette = [roles.dark, roles.primary, roles.delta, roles.alpha, roles.gamma, roles.zeta, roles.beta, roles.secondary];
        return {
          ...heatmapBase(roles),
          stroke: { width: 0 },
          legend: LEGEND_HIDDEN,
          xaxis: { tickAmount: NOISE_LABEL_TICKS, labels: { hideOverlappingLabels: true, rotate: 0, style: { colors: roles.text } }, axisTicks: { show: false } },
          plotOptions: {
            heatmap: {
              radius: 0,
              colorScale: {
                ranges: Array.from({ length: NOISE_BUCKETS }, (_, index) => ({
                  from: index / NOISE_BUCKETS,
                  to: index === NOISE_BUCKETS - 1 ? 1.01 : (index + 1) / NOISE_BUCKETS,
                  color: sampleRamp(palette, index / (NOISE_BUCKETS - 1)),
                  name: String(index),
                })),
              },
            },
          },
        };
      },
    },
  ),
];

