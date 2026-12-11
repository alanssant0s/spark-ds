import type { ApexOptions } from "apexcharts";
import type { ChartRoles } from "./chartRoles";
import { LEGEND_HIDDEN, legendBottom } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const CHART_HEIGHT = 300;
const ARC_START = -135;
const ARC_END = 135;
const TEMPERATURE_START = -110;
const TEMPERATURE_END = 110;
const TEMPERATURE_VALUE = 20.14;
const TEMPERATURE_MAX = 60;
const PERCENT_MAX = 100;
const SPEED_VALUE = 69.68;
const SPEED_BANDS = [30, 40, 30];
const SPEED_BAND_LABELS = ["0 - 30", "30 - 70", "70 - 100"];
const BASIC_SCORE = 50;
const RING_VALUE = 80;
const MULTI_RING_VALUES = [79, 85, 70];
const MULTI_RING_LABELS = ["Ring 1", "Ring 2", "Ring 3"];
const MULTI_GAUGE_VALUES = [20, 40, 60];
const MULTI_GAUGE_LABELS = ["Good", "Better", "Perfect"];
const VALUE_FONT_SIZE = "28px";
const BASIC_VALUE_FONT_SIZE = "24px";
const NAME_FONT_SIZE = "14px";
const SEMI_DONUT_PADDING_BOTTOM = -90;
const SEMI_DONUT_OFFSET_Y = 30;
const SPEED_VALUE_OFFSET_Y = -24;
const DONUT_HOLE = "65%";

const radialTrack = (roles: ChartRoles) => ({ background: roles.gray, strokeWidth: "100%" });

const radialBase = (roles: ChartRoles): ApexOptions => ({
  legend: LEGEND_HIDDEN,
  stroke: { lineCap: "butt" },
  plotOptions: {
    radialBar: { startAngle: ARC_START, endAngle: ARC_END, hollow: { size: "62%" }, track: radialTrack(roles) },
  },
});

export const echartGaugeCharts: ChartDefinition[] = [
  singleChart(
    { id: "chart-basic-gauge", title: "Basic Gauge Chart", height: CHART_HEIGHT },
    {
      type: "radialBar",
      series: [BASIC_SCORE],
      buildOptions: (roles) => ({
        ...radialBase(roles),
        colors: [roles.primary],
        labels: ["SCORE"],
        plotOptions: {
          radialBar: {
            startAngle: ARC_START,
            endAngle: ARC_END,
            hollow: { size: "62%" },
            track: radialTrack(roles),
            dataLabels: {
              name: { show: true, offsetY: 28, color: roles.text, fontSize: NAME_FONT_SIZE },
              value: {
                show: true,
                offsetY: -12,
                color: roles.ink,
                fontSize: BASIC_VALUE_FONT_SIZE,
                fontWeight: 700,
                formatter: (value: number) => String(Math.round(value)),
              },
            },
          },
        },
      }),
    },
  ),
  singleChart(
    { id: "chart-speed-stage-gauge", title: "Speed Stage Gauge Chart", height: CHART_HEIGHT },
    {
      type: "donut",
      series: SPEED_BANDS,
      buildOptions: (roles) => ({
        labels: SPEED_BAND_LABELS,
        colors: [roles.alpha, roles.beta, roles.alpha],
        stroke: { width: 0 },
        legend: LEGEND_HIDDEN,
        dataLabels: { enabled: false },
        grid: { padding: { bottom: SEMI_DONUT_PADDING_BOTTOM } },
        plotOptions: {
          pie: {
            startAngle: -90,
            endAngle: 90,
            offsetY: SEMI_DONUT_OFFSET_Y,
            donut: {
              size: DONUT_HOLE,
              labels: {
                show: true,
                name: { show: false },
                value: { show: true, offsetY: SPEED_VALUE_OFFSET_Y, fontSize: "18px", fontWeight: 700, color: roles.beta },
                total: {
                  show: true,
                  showAlways: true,
                  label: "",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: roles.beta,
                  formatter: () => `${SPEED_VALUE} km/h`,
                },
              },
            },
          },
        },
      }),
    },
  ),
  singleChart(
    { id: "chart-ring-gauge", title: "Ring Gauge Chart", height: CHART_HEIGHT },
    {
      type: "radialBar",
      series: [RING_VALUE],
      buildOptions: (roles) => ({
        ...radialBase(roles),
        colors: [roles.primary],
        labels: ["Progress"],
        stroke: { lineCap: "round" },
        plotOptions: {
          radialBar: {
            startAngle: 0,
            endAngle: 360,
            hollow: { size: "62%" },
            track: radialTrack(roles),
            dataLabels: {
              name: { show: false },
              value: { show: true, offsetY: 10, fontSize: VALUE_FONT_SIZE, fontWeight: 700, color: roles.primary, formatter: (value: number) => `${Math.round(value)}%` },
            },
          },
        },
      }),
    },
  ),
  singleChart(
    { id: "chart-temperature-gauge", title: "Temperature Chart", height: CHART_HEIGHT },
    {
      type: "radialBar",
      series: [(TEMPERATURE_VALUE / TEMPERATURE_MAX) * PERCENT_MAX],
      buildOptions: (roles) => ({
        ...radialBase(roles),
        colors: [roles.beta],
        labels: ["Temperature"],
        stroke: { lineCap: "round" },
        plotOptions: {
          radialBar: {
            startAngle: TEMPERATURE_START,
            endAngle: TEMPERATURE_END,
            hollow: { size: "62%" },
            track: radialTrack(roles),
            dataLabels: {
              name: { show: false },
              value: {
                show: true,
                offsetY: 10,
                fontSize: VALUE_FONT_SIZE,
                fontWeight: 700,
                color: roles.beta,
                formatter: () => `${TEMPERATURE_VALUE} °C`,
              },
            },
          },
        },
      }),
    },
  ),
  singleChart(
    { id: "chart-multiring-gauge", title: "Multi Ring Gauge Chart", height: CHART_HEIGHT },
    {
      type: "radialBar",
      series: MULTI_RING_VALUES,
      buildOptions: (roles) => ({
        ...radialBase(roles),
        colors: [roles.delta, roles.primary, roles.alpha],
        labels: MULTI_RING_LABELS,
        stroke: { lineCap: "round" },
        plotOptions: {
          radialBar: {
            startAngle: 0,
            endAngle: 360,
            hollow: { size: "35%" },
            track: { ...radialTrack(roles), margin: 8 },
            dataLabels: { show: false },
          },
        },
      }),
    },
  ),
  singleChart(
    { id: "chart-multi-gauge", title: "Multi Gauge Chart", height: CHART_HEIGHT },
    {
      type: "radialBar",
      series: MULTI_GAUGE_VALUES,
      buildOptions: (roles) => ({
        ...radialBase(roles),
        colors: [roles.primary, roles.alpha, roles.secondary],
        labels: MULTI_GAUGE_LABELS,
        stroke: { lineCap: "round" },
        legend: {
          ...legendBottom(roles),
          formatter: (label: string, details?: { seriesIndex: number }) =>
            details ? `${label}: ${MULTI_GAUGE_VALUES[details.seriesIndex]}%` : label,
        },
        plotOptions: {
          radialBar: {
            startAngle: ARC_START,
            endAngle: ARC_END,
            hollow: { size: "35%" },
            track: { ...radialTrack(roles), margin: 6 },
            dataLabels: { show: false },
          },
        },
      }),
    },
  ),
];
