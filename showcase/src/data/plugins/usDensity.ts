/** Densidade populacional (hab./mi²) por estado, como no exemplo do Leaflet, em grade de tiles. */
export type StateTile = { code: string; name: string; col: number; row: number; density: number };

const t = (code: string, name: string, col: number, row: number, density: number): StateTile => ({ code, name, col, row, density });

export const US_STATE_TILES: StateTile[] = [
  t("AK", "Alaska", 0, 0, 1.264), t("ME", "Maine", 11, 0, 43.04),
  t("VT", "Vermont", 10, 1, 67.73), t("NH", "New Hampshire", 11, 1, 147),
  t("WA", "Washington", 1, 2, 102.6), t("ID", "Idaho", 2, 2, 19.15), t("MT", "Montana", 3, 2, 6.858), t("ND", "North Dakota", 4, 2, 9.916),
  t("MN", "Minnesota", 5, 2, 67.14), t("IL", "Illinois", 6, 2, 231.5), t("WI", "Wisconsin", 7, 2, 105.2), t("MI", "Michigan", 8, 2, 173.9),
  t("NY", "New York", 9, 2, 412.3), t("RI", "Rhode Island", 10, 2, 1006), t("MA", "Massachusetts", 11, 2, 840.2),
  t("OR", "Oregon", 1, 3, 40.33), t("NV", "Nevada", 2, 3, 24.8), t("WY", "Wyoming", 3, 3, 5.851), t("SD", "South Dakota", 4, 3, 10.65),
  t("IA", "Iowa", 5, 3, 54.81), t("IN", "Indiana", 6, 3, 181.7), t("OH", "Ohio", 7, 3, 281.9), t("PA", "Pennsylvania", 8, 3, 284.3),
  t("NJ", "New Jersey", 9, 3, 1189), t("CT", "Connecticut", 10, 3, 739.1),
  t("CA", "California", 1, 4, 241.7), t("UT", "Utah", 2, 4, 34.3), t("CO", "Colorado", 3, 4, 49.33), t("NE", "Nebraska", 4, 4, 23.97),
  t("MO", "Missouri", 5, 4, 87.26), t("KY", "Kentucky", 6, 4, 110), t("WV", "West Virginia", 7, 4, 77.06), t("VA", "Virginia", 8, 4, 202.6),
  t("MD", "Maryland", 9, 4, 596.3), t("DE", "Delaware", 10, 4, 464.3),
  t("AZ", "Arizona", 2, 5, 57.05), t("NM", "New Mexico", 3, 5, 17.16), t("KS", "Kansas", 4, 5, 35.09), t("AR", "Arkansas", 5, 5, 56.43),
  t("TN", "Tennessee", 6, 5, 88.08), t("NC", "North Carolina", 7, 5, 198.2), t("SC", "South Carolina", 8, 5, 155.4), t("DC", "District of Columbia", 9, 5, 10065),
  t("OK", "Oklahoma", 4, 6, 55.22), t("LA", "Louisiana", 5, 6, 105), t("MS", "Mississippi", 6, 6, 63.5), t("AL", "Alabama", 7, 6, 94.65), t("GA", "Georgia", 8, 6, 169.5),
  t("HI", "Hawaii", 0, 7, 214.1), t("TX", "Texas", 4, 7, 98.07), t("FL", "Florida", 9, 7, 353.4),
];

export const TILE_GRID_COLUMNS = 12;
export const TILE_GRID_ROWS = 8;

/** Faixas de densidade (limite inferior), da mais densa para a menos densa. */
export const DENSITY_BREAKS = [1000, 500, 200, 100, 50, 20, 10, 0] as const;

/** Percentual de `--color-ds-primary` misturado ao canvas, por faixa. */
const COLOR_PERCENT_BY_BREAK: Record<(typeof DENSITY_BREAKS)[number], number> = {
  1000: 100, 500: 85, 200: 70, 100: 56, 50: 42, 20: 30, 10: 20, 0: 10,
};

export function densityBreak(density: number): (typeof DENSITY_BREAKS)[number] {
  return DENSITY_BREAKS.find((limit) => density > limit) ?? 0;
}

export function densityColor(density: number): string {
  return `color-mix(in srgb, var(--color-ds-primary) ${COLOR_PERCENT_BY_BREAK[densityBreak(density)]}%, var(--color-ds-canvas))`;
}
