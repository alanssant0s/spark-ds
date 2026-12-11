import type { ApexOptions } from "apexcharts";
import { mixColors, type ChartRoles } from "./chartRoles";
import { legendBottom, LEGEND_HIDDEN } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const DONUT_SIZE = "70%";
const SLICE_STROKE_WIDTH = 2;
const LABEL_FONT_SIZE = "11px";
const TITLE_FONT_SIZE = "13px";
const SUBTITLE_OFFSET_Y = 268;
const PIE_START_ANGLE_OFFSET = 0;
const GRAY_MIX_RATIO = 0.5;

export type PieDatum = { name: string; value: number };

export const BASIC_PIE: PieDatum[] = [
  { name: "Facebook", value: 1200 },
  { name: "Youtube", value: 1000 },
  { name: "Twitter", value: 800 },
  { name: "Linkedin", value: 600 },
  { name: "Github", value: 400 },
];
export const DOUGHNUT_PIE: PieDatum[] = [
  { name: "FB", value: 1200 },
  { name: "YT", value: 1000 },
  { name: "TX", value: 800 },
  { name: "LD", value: 600 },
  { name: "GT", value: 400 },
];
export const PLAN_PIE: PieDatum[] = [
  { name: "Starter", value: 1200 },
  { name: "Basic", value: 1000 },
  { name: "Optimal", value: 800 },
  { name: "Business", value: 600 },
  { name: "Premium", value: 400 },
];
export const MULTIPLE_PIE_PLANS: PieDatum[] = [
  { name: "Starter", value: 1048 },
  { name: "Basic", value: 735 },
  { name: "Optimal", value: 580 },
  { name: "Business", value: 484 },
  { name: "Premium", value: 300 },
  { name: "Platinum", value: 300 },
];
export const MULTIPLE_PIE_SOCIAL: PieDatum[] = [
  { name: "Facebook", value: 1048 },
  { name: "Youtube", value: 735 },
  { name: "Twitter", value: 580 },
  { name: "Linkedin", value: 484 },
  { name: "Github", value: 300 },
];
export const LABELED_PIE: PieDatum[] = [
  { name: "Starter", value: 850 },
  { name: "Starter Pro", value: 750 },
  { name: "Basic", value: 457 },
  { name: "Optimal", value: 654 },
  { name: "Business", value: 447 },
  { name: "Classic addition", value: 682 },
  { name: "Premium", value: 471 },
  { name: "Platinum", value: 524 },
];
export const NIGHTINGALE: PieDatum[] = [
  { name: "Rose 1", value: 40 },
  { name: "Rose 2", value: 38 },
  { name: "Rose 3", value: 32 },
  { name: "Rose 4", value: 30 },
  { name: "Rose 5", value: 28 },
  { name: "Rose 6", value: 26 },
  { name: "Rose 7", value: 22 },
  { name: "Rose 8", value: 18 },
];

const names = (data: readonly PieDatum[]): string[] => data.map((item) => item.name);
const values = (data: readonly PieDatum[]): number[] => data.map((item) => item.value);

/** Rótulo externo com o nome da fatia (os `label` do ECharts). */
const nameLabels = (data: readonly PieDatum[], roles: ChartRoles): ApexOptions["dataLabels"] => ({
  enabled: true,
  formatter: (_value: unknown, details?: { seriesIndex: number }) => (details ? data[details.seriesIndex].name : ""),
  style: { fontSize: LABEL_FONT_SIZE, fontWeight: 500, colors: [roles.gray] },
  dropShadow: { enabled: false },
});

const pieBase = (data: readonly PieDatum[], colors: string[]): ApexOptions => ({
  labels: names(data),
  colors,
  stroke: { width: 0 },
  legend: LEGEND_HIDDEN,
  plotOptions: { pie: { startAngle: PIE_START_ANGLE_OFFSET } },
});

/** Pie com título interno no topo e subtítulo na base, como o `title` duplo do ECharts. */
function titledPie(title: string, subtitle: string, colors: (roles: ChartRoles) => string[]) {
  return (roles: ChartRoles): ApexOptions => ({
    ...pieBase(LABELED_PIE, colors(roles)),
    dataLabels: nameLabels(LABELED_PIE, roles),
    title: { text: title, align: "center", style: { fontSize: TITLE_FONT_SIZE, fontWeight: 600, color: roles.text } },
    subtitle: { text: subtitle, align: "center", offsetY: SUBTITLE_OFFSET_Y, style: { color: roles.text } },
  });
}

const rolePalette = (roles: ChartRoles) => [roles.primary, roles.beta, roles.delta, roles.secondary, roles.gamma];
const planPalette = (roles: ChartRoles) => [roles.primary, roles.alpha, roles.delta, roles.secondary, roles.beta];

export const echartPieCharts: ChartDefinition[] = [
  singleChart(
    { id: "echart-pie-basic", title: "Basic Pie Chart", height: CHART_HEIGHT },
    {
      type: "pie",
      series: values(BASIC_PIE),
      buildOptions: (roles) => ({
        ...pieBase(BASIC_PIE, rolePalette(roles)),
        dataLabels: nameLabels(BASIC_PIE, roles),
      }),
    },
  ),
  singleChart(
    { id: "echart-doughnut-pie-basic", title: "Doughnut Pie Chart", height: CHART_HEIGHT },
    {
      type: "donut",
      series: values(DOUGHNUT_PIE),
      buildOptions: (roles) => ({
        ...pieBase(DOUGHNUT_PIE, planPalette(roles)),
        dataLabels: { enabled: false },
        legend: legendBottom(roles),
        plotOptions: { pie: { donut: { size: DONUT_SIZE } } },
      }),
    },
  ),
  singleChart(
    { id: "echart-doughnut-rounded-pie-basic", title: "Doughnut Rounded Pie Chart", height: CHART_HEIGHT },
    {
      type: "donut",
      series: values(PLAN_PIE),
      buildOptions: (roles) => ({
        ...pieBase(PLAN_PIE, planPalette(roles)),
        dataLabels: { enabled: false },
        stroke: { width: SLICE_STROKE_WIDTH + 2, colors: [roles.gray] },
        legend: { ...legendBottom(roles), position: "left", horizontalAlign: "left" },
        plotOptions: { pie: { donut: { size: "60%" } } },
      }),
    },
  ),
  {
    id: "echart-pie-multiple-chart",
    title: "Multiple Pie Chart",
    height: CHART_HEIGHT,
    panelColumns: 2,
    panels: [
      {
        type: "pie",
        series: values(MULTIPLE_PIE_PLANS),
        buildOptions: (roles) => ({
          ...pieBase(MULTIPLE_PIE_PLANS, [roles.alpha, roles.primary, roles.secondary, roles.beta, roles.gamma, roles.delta]),
          dataLabels: { enabled: false },
          legend: LEGEND_HIDDEN,
        }),
      },
      {
        type: "pie",
        series: values(MULTIPLE_PIE_SOCIAL),
        buildOptions: (roles) => ({
          ...pieBase(MULTIPLE_PIE_SOCIAL, [roles.primary, roles.gamma, roles.delta, roles.secondary, roles.beta]),
          dataLabels: { enabled: false },
          legend: LEGEND_HIDDEN,
        }),
      },
    ],
  },
  singleChart(
    { id: "echart-pie-label-align-chart", title: "Pie Label Align Chart", height: CHART_HEIGHT },
    {
      type: "pie",
      series: values(LABELED_PIE),
      buildOptions: titledPie("Pie Label Align Chart", 'alignTo: "labelLine"', (roles) => labeledPalette(roles, roles.gamma)),
    },
  ),
  singleChart(
    { id: "echart-pie-nightingale-chart", title: "Nightingale Map", height: CHART_HEIGHT },
    {
      type: "polarArea",
      series: values(NIGHTINGALE),
      buildOptions: (roles) => ({
        labels: names(NIGHTINGALE),
        colors: [roles.primary, roles.beta, roles.delta, roles.secondary, roles.gamma, roles.alpha, roles.zeta, roles.dark],
        legend: LEGEND_HIDDEN,
        stroke: { width: SLICE_STROKE_WIDTH, colors: [roles.gray] },
        yaxis: { show: false },
        plotOptions: { polarArea: { rings: { strokeWidth: 0 }, spokes: { strokeWidth: 0 } } },
        fill: { opacity: 0.9 },
        dataLabels: { enabled: false },
      }),
    },
  ),
  singleChart(
    { id: "echart-pie-edge-align-chart", title: "Pie Edge Align Chart", height: CHART_HEIGHT },
    {
      type: "pie",
      series: values(LABELED_PIE),
      buildOptions: titledPie("Pie Edge Align Chart", 'alignTo: "edge"', (roles) => labeledPalette(roles, roles.alpha)),
    },
  ),
];

/** Paleta de 8 fatias (Starter … Platinum): o 3º tom muda entre os dois gráficos do original. */
function labeledPalette(roles: ChartRoles, thirdColor: string): string[] {
  return [
    roles.primary,
    roles.secondary,
    thirdColor,
    roles.delta,
    roles.beta,
    roles.dark,
    roles.zeta,
    mixColors(roles.gray, roles.text, GRAY_MIX_RATIO),
  ];
}
