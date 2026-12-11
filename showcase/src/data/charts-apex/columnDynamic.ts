import { labelOnly, seriesNameOnly } from "./formatters";
import { role, type ChartRole, type ChartSpec } from "./types";

/** Modelos do seletor "Dynamic Loaded Chart". */
export const DYNAMIC_MODELS = [
  { value: "iphone5", label: "iPhone 5" },
  { value: "iphone6", label: "iPhone 6" },
  { value: "iphone7", label: "iPhone 7" },
] as const;

export type DynamicModel = (typeof DYNAMIC_MODELS)[number]["value"];

export type QuarterResult = { x: string; y: number };

export type YearResult = {
  year: string;
  total: number;
  /** Cor da barra anual e das colunas trimestrais dela. */
  role: ChartRole;
  quarters: QuarterResult[];
};

/** Ordem das cores por posição da barra (primary, secondary, info, danger, warning, success). */
const YEAR_ROLES: readonly ChartRole[] = ["primary", "secondary", "delta", "beta", "gamma", "alpha"];

const FIRST_YEAR = 2019;

const RESULTS: ReadonlyArray<{ total: number; quarters: readonly number[] }> = [
  { total: 400, quarters: [120, 90, 100, 90] },
  { total: 430, quarters: [120, 110, 90, 110] },
  { total: 448, quarters: [70, 100, 140, 138] },
  { total: 470, quarters: [150, 60, 190, 70] },
  { total: 540, quarters: [120, 120, 130, 170] },
  { total: 580, quarters: [170, 130, 120, 160] },
];

/** Cada modelo mostra os mesmos resultados em outra ordem (fixa, sem aleatoriedade). */
const MODEL_ORDER: Record<DynamicModel, readonly number[]> = {
  iphone5: [0, 1, 2, 3, 4, 5],
  iphone6: [3, 0, 5, 1, 4, 2],
  iphone7: [5, 2, 0, 4, 1, 3],
};

const QUARTER_LABELS = ["Q1", "Q2", "Q3", "Q4"] as const;

/** Resultados anuais (com trimestres) do modelo escolhido. */
export function yearResultsFor(model: DynamicModel): YearResult[] {
  return MODEL_ORDER[model].map((resultIndex, position) => {
    const result = RESULTS[resultIndex] ?? RESULTS[0]!;
    return {
      year: String(FIRST_YEAR + position),
      total: result.total,
      role: YEAR_ROLES[position] ?? "primary",
      quarters: result.quarters.map((y, quarter) => ({ x: QUARTER_LABELS[quarter] ?? "", y })),
    };
  });
}

export const DYNAMIC_YEAR_ID = "barYear";
export const DYNAMIC_QUARTER_ID = "barQuarter";

/** Barras anuais: clique numa barra para ver os trimestres. */
export const dynamicYearSpec: ChartSpec = {
  id: "chart-year",
  title: "Dynamic Loaded Chart",
  type: "bar",
  height: 400,
  series: [],
  options: {
    chart: { id: DYNAMIC_YEAR_ID, toolbar: { show: false } },
    plotOptions: { bar: { distributed: true, horizontal: true, barHeight: "75%", dataLabels: { position: "bottom" } } },
    dataLabels: {
      enabled: true,
      style: { colors: [role("onColor")] },
      formatter: labelOnly,
      offsetX: 10,
      dropShadow: { enabled: true },
    },
    states: {
      hover: { filter: { type: "none" } },
      active: { allowMultipleDataPointsSelection: true, filter: { type: "darken", value: 1 } },
    },
    tooltip: { shared: false, x: { show: false }, y: { title: { formatter: labelOnly } } },
    title: { text: "Yearly Results", offsetX: 5, style: { fontSize: "14px", fontWeight: 700 } },
    subtitle: { text: "(Click on bar to see details)", offsetX: 5, style: { fontSize: "12px", fontWeight: 500 } },
    xaxis: { axisBorder: { show: false } },
    yaxis: { labels: { show: false } },
    legend: { show: false },
    grid: { borderColor: role("border"), padding: { top: -10, right: 0, bottom: -15, left: 0 } },
  },
};

/** Colunas empilhadas dos trimestres do(s) ano(s) selecionado(s). */
export const dynamicQuarterSpec: ChartSpec = {
  id: "chart-quarter",
  title: "Dynamic Loaded Chart",
  type: "bar",
  height: 400,
  series: [{ data: [] }],
  options: {
    chart: { id: DYNAMIC_QUARTER_ID, stacked: true, toolbar: { show: false } },
    plotOptions: { bar: { columnWidth: "50%", horizontal: false } },
    legend: { show: false },
    grid: { yaxis: { lines: { show: false } }, xaxis: { lines: { show: true } } },
    xaxis: { axisBorder: { show: false } },
    yaxis: { labels: { show: false } },
    title: { text: "Quarterly Results", offsetX: 10, style: { fontSize: "14px", fontWeight: 700 } },
    tooltip: { shared: false, x: { formatter: seriesNameOnly }, y: { title: { formatter: labelOnly } } },
  },
};
