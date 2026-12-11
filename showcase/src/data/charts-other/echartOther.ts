import { mixColors, withAlpha } from "./chartRoles";
import { NESTED_PIE } from "./nestedDonut";
import { createSeededRandom } from "./seeded";
import { legendTop } from "./shared";
import { singleChart, type ChartDefinition } from "./types";

const PICTORIAL_HEIGHT = 400;
const SUNBURST_HEIGHT = 399;
const DAY_COUNT = 20;
const DAY_MS = 24 * 60 * 60 * 1000;
const PICTORIAL_SEED = 2025;
const PICTORIAL_START_UTC = Date.UTC(2025, 0, 1);
const VALUE_SPREAD = 200;
const MARKER_SIZE = 7;
const COLUMN_WIDTH = "35%";
const COLUMN_RADIUS = 5;
const GRID_DIM_RATIO = 0.55;

type TreemapLeaf = { x: string; y: number };

/** Hierarquia "Grandpa / Nancy" achatada em folhas por ramo (o Apex não tem sunburst). */
export const FAMILY_BRANCHES: ReadonlyArray<{ name: string; leaves: TreemapLeaf[] }> = [
  {
    name: "Grandpa / Uncle Leo",
    leaves: [
      { x: "Uncle Leo", y: 4 },
      { x: "Cousin Jack", y: 2 },
      { x: "Cousin Mary", y: 3 },
      { x: "Jackson", y: 2 },
      { x: "Cousin Ben", y: 4 },
    ],
  },
  {
    name: "Grandpa / Father",
    leaves: [
      { x: "Father", y: 4 },
      { x: "Me", y: 5 },
      { x: "Brother Peter", y: 1 },
    ],
  },
  {
    name: "Nancy / Uncle Nike",
    leaves: [
      { x: "Cousin Betty", y: 1 },
      { x: "Cousin Jenny", y: 2 },
    ],
  },
];

/** Dois conjuntos diários (Apple/Samsung) determinísticos, no lugar do `Math.random()` do original. */
function pictorialSeries() {
  const random = createSeededRandom(PICTORIAL_SEED);
  const samsung = Array.from({ length: DAY_COUNT }, () => random() * VALUE_SPREAD);
  const apple = samsung.map((value) => value + random() * VALUE_SPREAD);
  const toPoints = (values: number[]) =>
    values.map((value, index) => ({ x: PICTORIAL_START_UTC + index * DAY_MS, y: Math.round(value) }));
  return { apple: toPoints(apple), samsung: toPoints(samsung) };
}

const pictorial = pictorialSeries();

export const echartOtherCharts: ChartDefinition[] = [
  singleChart(
    { id: "echart-pictorialbar-dotted", title: "Pictorialbar Dotted Chart", height: PICTORIAL_HEIGHT, darkSurface: true },
    {
      type: "line",
      series: [
        { name: "Apple", type: "line", data: pictorial.apple },
        { name: "Samsung", type: "column", data: pictorial.samsung },
      ],
      buildOptions: (roles) => ({
        chart: { foreColor: roles.gray },
        colors: [roles.zeta, roles.primary],
        stroke: { width: [2, 0], curve: "smooth" },
        markers: { size: [MARKER_SIZE, 0], colors: ["transparent"], strokeColors: roles.zeta, strokeWidth: 2 },
        plotOptions: { bar: { columnWidth: COLUMN_WIDTH, borderRadius: COLUMN_RADIUS } },
        fill: {
          type: ["solid", "gradient"],
          gradient: {
            type: "vertical",
            gradientToColors: [roles.zeta, roles.beta],
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
          },
        },
        grid: { borderColor: mixColors(roles.hairline, roles.text, GRID_DIM_RATIO), strokeDashArray: 4 },
        legend: { ...legendTop(roles), labels: { colors: roles.gray } },
        xaxis: {
          type: "datetime",
          labels: { style: { colors: withAlpha(roles.gray, 0.7) }, datetimeUTC: true },
          axisTicks: { show: false },
        },
        yaxis: [{ labels: { style: { colors: withAlpha(roles.gray, 0.7) } } }, { show: false }],
        tooltip: { theme: "dark" },
      }),
    },
  ),
  singleChart(
    { id: "echar-basic-sunburst", title: "Basic Sunburst Chart", height: SUNBURST_HEIGHT },
    {
      type: "treemap",
      series: FAMILY_BRANCHES.map((branch) => ({ name: branch.name, data: branch.leaves })),
      buildOptions: (roles) => ({
        colors: [roles.beta, roles.secondary, roles.delta],
        legend: { show: true, position: "bottom", labels: { colors: roles.text } },
        dataLabels: { enabled: true, style: { fontSize: "12px", colors: [roles.gray] } },
        plotOptions: { treemap: { enableShades: false, distributed: false } },
        stroke: { width: 2, colors: [roles.gray] },
      }),
    },
  ),
  {
    id: "chart-pie-nest",
    title: "Nested Pie Chart",
    wide: true,
    height: NESTED_PIE.height,
    panels: [],
    nestedDonut: NESTED_PIE,
  },
];
