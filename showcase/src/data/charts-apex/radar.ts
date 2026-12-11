import { affix, everyOtherTick } from "./formatters";
import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-radar` (Paces), na ordem do original. */
export const radarCharts: ChartSpec[] = [
  {
    id: "basic-radar",
    title: "Basic Radar Chart",
    type: "radar",
    height: 350,
    series: [{ name: "Series 1", data: [85, 70, 60, 90, 75, 65] }],
    options: {
      labels: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL"],
      colors: [role("primary")],
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "radar-polygon",
    title: "Radar with Polygon-fill",
    type: "radar",
    height: 350,
    series: [{ name: "Activity Level", data: [80, 60, 75, 90, 50, 70, 65] }],
    options: {
      colors: [role("secondary")],
      labels: ["Cardio", "Strength Training", "Flexibility", "Endurance", "Balance", "HIIT", "Mobility"],
      plotOptions: { radar: { size: 120 } },
      markers: { size: 4, colors: [role("alpha")], strokeWidth: 2 },
      tooltip: { y: { formatter: affix("", " pts") } },
      yaxis: { tickAmount: 7, labels: { formatter: everyOtherTick } },
    },
  },
  {
    id: "radar-multiple-series",
    title: "Radar – Multiple Series",
    type: "radar",
    height: 350,
    series: [
      { name: "Marketing", data: [85, 70, 65, 90, 60, 75] },
      { name: "Sales", data: [60, 80, 75, 55, 95, 70] },
      { name: "IT", data: [78, 65, 80, 40, 60, 85] },
    ],
    options: {
      colors: [role("primary"), role("secondary"), role("zeta")],
      stroke: { width: 0 },
      plotOptions: { radar: { size: 120 } },
      fill: { opacity: 0.4 },
      markers: { size: 0 },
      legend: { offsetY: 5 },
      labels: [
        "Customer Satisfaction",
        "Revenue Growth",
        "Efficiency",
        "Innovation",
        "Support Quality",
        "Compliance",
      ],
      chart: { toolbar: { show: false } },
    },
  },
];
