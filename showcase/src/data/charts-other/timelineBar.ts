import { createSeededRandom } from "./seeded";
import { MONTHS_LONG } from "./shared";

export const TIMELINE_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025] as const;
export type TimelineYear = (typeof TIMELINE_YEARS)[number];

export const TIMELINE_SERIES_NAMES = ["Primary industry", "Secondary industry", "Tertiary Industry"] as const;

const MIN_VALUE = 100;
const VALUE_SPREAD = 3000;
const TIMELINE_SEED = 7777;
const THOUSAND = 1000;

/** Valores determinísticos por ano (3 séries x 12 meses), no lugar do `Math.random()` do original. */
function buildTimelineData(): Record<TimelineYear, number[][]> {
  const random = createSeededRandom(TIMELINE_SEED);
  const entries = TIMELINE_YEARS.map((year) => {
    const seriesValues = TIMELINE_SERIES_NAMES.map(() =>
      MONTHS_LONG.map(() => Number((random() * VALUE_SPREAD + MIN_VALUE).toFixed(2))),
    );
    return [year, seriesValues] as const;
  });
  return Object.fromEntries(entries) as Record<TimelineYear, number[][]>;
}

export const TIMELINE_DATA = buildTimelineData();

/** Rótulo de milhar do eixo Y ("2k"). */
export function formatThousands(value: number): string {
  return `${value / THOUSAND}k`;
}
