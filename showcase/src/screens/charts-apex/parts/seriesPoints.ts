import type { ChartSpec } from "@/data/charts-apex/types";

export type TimePoint = readonly [number, number];

function isTimePoint(value: unknown): value is TimePoint {
  return Array.isArray(value) && value.length === 2 && value.every((item) => typeof item === "number");
}

/** Pares `[timestamp, valor]` da primeira série do `spec` (falha alto se o formato mudar). */
export function timePoints(spec: ChartSpec): TimePoint[] {
  const series = Array.isArray(spec.series) ? spec.series[0] : undefined;
  const data: unknown = typeof series === "object" && series !== null && "data" in series ? series.data : undefined;
  if (!Array.isArray(data) || !data.every(isTimePoint)) {
    throw new Error(`A série de "${spec.id}" não é uma lista de pares [x, y].`);
  }
  return data;
}
