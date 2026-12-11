import { affix, toInteger } from "./formatters";
import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-radialbar` (Spark), na ordem do original. */
export const radialbarCharts: ChartSpec[] = [
  {
    id: "basic-radialbar",
    title: "Basic RadialBar Chart",
    type: "radialBar",
    height: 320,
    series: [82],
    options: {
      plotOptions: { radialBar: { hollow: { size: "70%" }, track: { background: role("track") } } },
      labels: ["Task Completion"],
      colors: [role("alpha")],
    },
  },
  {
    id: "multiple-radialbar",
    title: "Multiple RadialBars",
    type: "radialBar",
    height: 320,
    series: [75, 60, 85],
    options: {
      plotOptions: {
        radialBar: {
          track: { margin: 20, background: role("track") },
          hollow: { size: "5%" },
          dataLabels: { name: { show: false }, value: { show: false } },
        },
      },
      stroke: { lineCap: "round" },
      labels: ["Marketing", "Sales", "Engineering", "HR"],
      responsive: [{ breakpoint: 380, options: { chart: { height: 260 } } }],
      colors: [role("secondary"), role("beta"), role("primary")],
    },
  },
  {
    id: "circle-angle-radial",
    title: "Circle Chart - Custom Angle",
    type: "radialBar",
    height: 380,
    series: [82, 65, 74, 58],
    options: {
      plotOptions: {
        radialBar: {
          offsetY: -30,
          startAngle: 0,
          endAngle: 270,
          hollow: { margin: 5, size: "30%", background: "transparent" },
          track: { background: role("track") },
          dataLabels: { name: { show: false }, value: { show: false } },
        },
      },
      labels: ["Instagram", "YouTube", "TikTok", "Snapchat"],
      colors: [role("zeta"), role("secondary"), role("delta"), role("beta")],
      legend: {
        show: true,
        floating: true,
        fontSize: "14px",
        fontWeight: 500,
        position: "left",
        offsetX: 10,
        offsetY: 10,
        labels: { useSeriesColors: true },
        markers: { size: 5 },
        itemMargin: { horizontal: 1 },
      },
      responsive: [{ breakpoint: 480, options: { legend: { show: false } } }],
    },
  },
  {
    id: "image-radial",
    title: "Circle Chart with Image",
    type: "radialBar",
    height: 360,
    series: [82],
    options: {
      // Aproximação: o original usa uma foto externa; aqui, cor sólida do tema.
      fill: { type: "solid", colors: [role("gamma")] },
      plotOptions: { radialBar: { hollow: { size: "70%" } } },
      stroke: { lineCap: "round" },
      labels: ["Portfolio Growth"],
      grid: { padding: { bottom: -5, top: -5 } },
      responsive: [{ breakpoint: 380, options: { chart: { height: 280 } } }],
    },
  },
  {
    id: "stroked-guage-radial",
    title: "Stroked Circular Guage",
    type: "radialBar",
    height: 380,
    series: [58],
    options: {
      plotOptions: {
        radialBar: {
          startAngle: -135,
          endAngle: 135,
          dataLabels: {
            name: { fontSize: "14px", fontWeight: 500, offsetY: 120 },
            value: { offsetY: 76, fontSize: "22px", formatter: affix("", "%") },
          },
          track: { background: role("track"), margin: 0 },
        },
      },
      colors: [role("secondary")],
      fill: {
        gradient: {
          shade: "dark",
          shadeIntensity: 0.2,
          inverseColors: false,
          opacityFrom: 1,
          opacityTo: 1,
          stops: [0, 50, 65, 91],
        },
      },
      stroke: { dashArray: 4 },
      labels: ["CPU Utilization"],
      grid: { padding: { bottom: -10, top: -10 } },
      responsive: [{ breakpoint: 380, options: { chart: { height: 280 } } }],
    },
  },
  {
    id: "gradient-chart",
    title: "Gradient Circular Chart",
    type: "radialBar",
    height: 330,
    series: [62],
    options: {
      plotOptions: {
        radialBar: {
          startAngle: -135,
          endAngle: 225,
          hollow: {
            margin: 0,
            size: "70%",
            background: "transparent",
            imageOffsetX: 0,
            imageOffsetY: 0,
            position: "front",
            dropShadow: { enabled: true, top: 3, left: 0, blur: 4, opacity: 0.24 },
          },
          track: { background: role("track"), strokeWidth: "67%", margin: 0 },
          dataLabels: {
            show: true,
            name: { offsetY: -10, show: true, fontSize: "14px", fontWeight: 500 },
            value: { show: true, formatter: toInteger, color: role("body"), fontSize: "36px" },
          },
        },
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "dark",
          type: "horizontal",
          shadeIntensity: 0.5,
          inverseColors: true,
          opacityFrom: 1,
          opacityTo: 1,
          stops: [0, 100],
        },
      },
      stroke: { lineCap: "round" },
      labels: ["System Load"],
      colors: [role("delta"), role("zeta")],
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "semi-circle-gauge",
    title: "Semi Circle Gauge",
    type: "radialBar",
    height: 340,
    series: [80],
    options: {
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle: 90,
          track: {
            background: role("track"),
            strokeWidth: "97%",
            margin: 5,
            dropShadow: { top: 2, left: 0, color: role("border"), opacity: 1, blur: 2 },
          },
          dataLabels: { name: { show: false }, value: { offsetY: -2, fontSize: "22px" } },
        },
      },
      grid: { padding: { top: -10 } },
      labels: ["Average Results"],
      colors: [role("beta")],
      chart: { offsetY: -20, sparkline: { enabled: true } },
    },
  },
];
