import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-slope` (Paces), na ordem do original. */
export const slopeCharts: ChartSpec[] = [
  {
    id: "basic-slope",
    title: "Basic Slope",
    type: "line",
    height: 350,
    series: [
      { name: "Product A", data: [{ x: "Jan", y: 120 }, { x: "Feb", y: 160 }] },
      { name: "Product B", data: [{ x: "Jan", y: 90 }, { x: "Feb", y: 130 }] },
      { name: "Product C", data: [{ x: "Jan", y: 150 }, { x: "Feb", y: 100 }] },
    ],
    options: {
      colors: [role("alpha"), role("beta"), role("alpha")],
      plotOptions: { line: { isSlopeChart: true } },
      dataLabels: { enabled: true },
      stroke: { width: 4 },
      xaxis: { labels: { style: { fontSize: "14px", fontWeight: 500 } } },
      chart: { width: "100%", toolbar: { show: false } },
    },
  },
  {
    id: "multi-slope",
    title: "Multi Slope",
    type: "line",
    height: 350,
    series: [
      {
        name: "Desktop",
        data: [
          { x: "Page Views", y: 1200 },
          { x: "Unique Visitors", y: 950 },
          { x: "Conversions", y: 300 },
        ],
      },
      {
        name: "Tablet",
        data: [
          { x: "Page Views", y: 900 },
          { x: "Unique Visitors", y: 600 },
          { x: "Conversions", y: 220 },
        ],
      },
      {
        name: "Mobile",
        data: [
          { x: "Page Views", y: 1600 },
          { x: "Unique Visitors", y: 1100 },
          { x: "Conversions", y: 500 },
        ],
      },
      {
        name: "Other Devices",
        data: [
          { x: "Page Views", y: 300 },
          { x: "Unique Visitors", y: 250 },
          { x: "Conversions", y: 100 },
        ],
      },
    ],
    options: {
      colors: [role("secondary"), role("zeta"), role("delta"), role("beta")],
      plotOptions: { line: { isSlopeChart: true } },
      tooltip: { followCursor: true, intersect: false, shared: true },
      dataLabels: { background: { enabled: true } },
      yaxis: { show: true, labels: { show: true } },
      xaxis: { position: "bottom", labels: { style: { fontSize: "14px", fontWeight: 500 } } },
      legend: { show: true, position: "top", horizontalAlign: "left" },
      stroke: { width: [2, 3, 4, 2], dashArray: [0, 0, 5, 2], curve: "smooth" },
      chart: { width: 600 },
    },
  },
];
