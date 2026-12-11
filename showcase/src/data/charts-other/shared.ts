import type { ApexOptions } from "apexcharts";
import type { ChartRoles } from "./chartRoles";
import { createSeededRandom } from "./seeded";

export const WEEKDAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const WEEKDAYS_LONG = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;
export const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;
export const MONTHS_SHORT = MONTHS_LONG.map((month) => month.slice(0, 3));

/** Sem animação de entrada: os gráficos já nascem desenhados (e os screenshots ficam estáveis). */
export const NO_ANIMATION: NonNullable<ApexOptions["chart"]> = { animations: { enabled: false } };

const LEGEND_MARKER_SIZE = 8;
const LEGEND_ITEM_GAP = 8;
const MARKER_STROKE_WIDTH = 2;

/** Legenda no topo, centralizada, com marcadores redondos (estilo Chart.js/ECharts do Paces). */
export function legendTop(roles: ChartRoles): ApexOptions["legend"] {
  return {
    show: true,
    position: "top",
    horizontalAlign: "center",
    labels: { colors: roles.text },
    markers: { size: LEGEND_MARKER_SIZE, strokeWidth: 0 },
    itemMargin: { horizontal: LEGEND_ITEM_GAP },
  };
}

/** Legenda na base, centralizada. */
export function legendBottom(roles: ChartRoles): ApexOptions["legend"] {
  return { ...legendTop(roles), position: "bottom" };
}

/** Legenda oculta. */
export const LEGEND_HIDDEN: ApexOptions["legend"] = { show: false };

/** Marcadores circulares vazados com a mesma cor da linha. */
export function lineMarkers(size: number): ApexOptions["markers"] {
  return { size, strokeWidth: MARKER_STROKE_WIDTH, hover: { sizeOffset: 2 } };
}

/** Eixo x categórico sem traços, com a linha do eixo tracejada (padrão dos gráficos do Paces). */
export function categoryXAxis(categories: readonly string[], roles: ChartRoles): ApexOptions["xaxis"] {
  return {
    categories: [...categories],
    axisTicks: { show: false },
    axisBorder: { show: true, color: roles.hairline },
    labels: { rotate: 0, hideOverlappingLabels: true, style: { colors: roles.text } },
  };
}

/** Separador de milhar nos rótulos numéricos (2,450). */
function formatThousands(value: number): string {
  return Number.isFinite(value) ? value.toLocaleString("en-US", { maximumFractionDigits: 2 }) : String(value);
}

/** Eixo y padrão: rótulos discretos, sem linha. */
export function valueYAxis(roles: ChartRoles): ApexOptions["yaxis"] {
  return { labels: { style: { colors: roles.text }, formatter: formatThousands } };
}

const DAY_MS = 24 * 60 * 60 * 1000;

export type TimePoint = { x: number; y: number };

/** Passeio aleatório diário determinístico (substitui o "Dynamic Line" em tempo real). */
export function dailyRandomWalk(seed: number, startUtcMs: number, length: number, spread: number): TimePoint[] {
  const random = createSeededRandom(seed);
  let value = random() * 100;
  return Array.from({ length }, (_, index) => {
    value += random() * (spread * 2 + 1) - spread;
    return { x: startUtcMs + index * DAY_MS, y: Math.round(value) };
  });
}

/** ECharts desenha a 1ª categoria do eixo Y embaixo; o Apex, em cima. Inverte para manter a ordem visual. */
export function bottomUp<T>(items: readonly T[]): T[] {
  return [...items].reverse();
}
