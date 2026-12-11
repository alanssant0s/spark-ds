import { yearOfTimestamp } from "./formatters";
import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-boxplot` (Paces), na ordem do original. */
export const boxplotCharts: ChartSpec[] = [
  {
    id: "basic-boxplot",
    title: "Basic Boxplot",
    type: "boxPlot",
    height: 350,
    series: [
      {
        type: "boxPlot",
        data: [
          { x: "Q1 2022", y: [12, 18, 21, 26, 34] },
          { x: "Q2 2022", y: [10, 14, 19, 24, 30] },
          { x: "Q3 2022", y: [9, 13, 17, 22, 28] },
          { x: "Q4 2022", y: [14, 19, 23, 27, 35] },
          { x: "Q1 2023", y: [11, 15, 20, 25, 32] },
          { x: "Q2 2023", y: [13, 17, 22, 26, 33] },
          { x: "Q3 2023", y: [15, 19, 24, 29, 37] },
        ],
      },
    ],
    options: {
      plotOptions: { boxPlot: { colors: { upper: role("secondary"), lower: role("delta") } } },
      stroke: { colors: [role("muted")] },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "scatter-boxplot",
    title: "Scatter Boxplot",
    type: "boxPlot",
    height: 350,
    series: [
      {
        name: "Resolution Time",
        type: "boxPlot",
        data: [
          { x: 1514764800000, y: [12, 18, 22, 26, 31] },
          { x: 1546300800000, y: [14, 20, 24, 28, 34] },
          { x: 1577836800000, y: [10, 16, 21, 25, 30] },
          { x: 1609459200000, y: [11, 17, 23, 27, 33] },
          { x: 1640995200000, y: [13, 19, 25, 30, 36] },
        ],
      },
      {
        name: "Outliers",
        type: "scatter",
        data: [
          { x: 1514764800000, y: 8 },
          { x: 1546300800000, y: 37 },
          { x: 1577836800000, y: 5 },
          { x: 1609459200000, y: 38 },
          { x: 1640995200000, y: 40 },
        ],
      },
    ],
    options: {
      colors: [role("alpha"), role("alpha")],
      plotOptions: { boxPlot: { colors: { upper: role("alpha"), lower: role("beta") } } },
      stroke: { colors: [role("muted")] },
      legend: { offsetY: 5 },
      xaxis: { type: "datetime", tooltip: { formatter: yearOfTimestamp } },
      grid: { padding: { bottom: 5 } },
      tooltip: { shared: false, intersect: true },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "horizontal-boxplot",
    title: "Horizontal BoxPlot",
    type: "boxPlot",
    height: 350,
    series: [
      {
        data: [
          { x: "Monday", y: [2, 3, 4, 5, 7] },
          { x: "Tuesday", y: [1.5, 2.5, 3.5, 4.5, 6] },
          { x: "Wednesday", y: [3, 4, 5, 6, 8] },
          { x: "Thursday", y: [2.2, 3.2, 4.2, 5.5, 6.5] },
          { x: "Friday", y: [2.8, 3.6, 4.6, 5.8, 7.2] },
          { x: "Saturday", y: [1, 2, 3, 4, 5.5] },
          { x: "Sunday", y: [2.5, 3.5, 4.5, 5.2, 6.8] },
        ],
      },
    ],
    options: {
      plotOptions: {
        bar: { horizontal: true, barHeight: "50%" },
        boxPlot: { colors: { upper: role("beta"), lower: role("zeta") } },
      },
      xaxis: { axisBorder: { show: false } },
      stroke: { colors: [role("muted")] },
      grid: { padding: { right: 20 } },
      chart: { toolbar: { show: false } },
    },
  },
];
