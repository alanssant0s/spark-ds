import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-polar-area` (Spark), na ordem do original. */
export const polarAreaCharts: ChartSpec[] = [
  {
    id: "basic-polar-area",
    title: "Basic Polar Area Chart",
    type: "polarArea",
    height: 380,
    series: [30, 45, 28, 22, 18, 12],
    options: {
      stroke: { colors: [role("onColor")] },
      fill: { opacity: 0.8 },
      labels: ["Marketing", "Research", "Operations", "Sales", "HR", "Support"],
      colors: [
        role("primary"),
        role("secondary"),
        role("delta"),
        role("beta"),
        role("alpha"),
        role("zeta"),
      ],
      legend: { position: "bottom" },
      responsive: [
        {
          breakpoint: 480,
          options: { chart: { width: 200 }, legend: { position: "bottom" } },
        },
      ],
    },
  },
  {
    id: "monochrome-polar-area",
    title: "Monochrome Polar Area",
    type: "polarArea",
    height: 380,
    series: [35, 48, 55, 60, 70],
    options: {
      labels: ["Planning", "Design", "Development", "Testing", "Deployment"],
      fill: { opacity: 1 },
      stroke: { width: 1 },
      yaxis: { show: false },
      legend: { position: "bottom" },
      plotOptions: { polarArea: { rings: { strokeWidth: 0 }, spokes: { strokeWidth: 0 } } },
      theme: {
        monochrome: { enabled: true, shadeTo: "light", color: role("primary"), shadeIntensity: 0.6 },
      },
    },
  },
];
