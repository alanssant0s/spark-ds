/** Valores fixos para os botões "Update" (sem aleatoriedade): cada clique avança no ciclo. */

export const DONUT_INITIAL: readonly number[] = [64, 75, 33, 53];

/** RANDOMIZE: próximos valores das quatro fatias. */
export const DONUT_RANDOMIZED: readonly (readonly number[])[] = [
  [42, 88, 17, 61],
  [73, 29, 94, 38],
  [55, 67, 81, 12],
  [21, 46, 59, 90],
];

/** ADD: valor da fatia nova. */
export const DONUT_ADDED_VALUES: readonly number[] = [47, 82, 26, 69];

/** Mínimo de fatias que REMOVE preserva. */
export const DONUT_MIN_SLICES = 1;

export type RadarSeriesValues = { name: string; data: number[] };

/** "Update" do radar: três conjuntos fixos (Marketing, Sales, IT), em rodízio. */
export const RADAR_UPDATES: readonly (readonly RadarSeriesValues[])[] = [
  [
    { name: "Marketing", data: [62, 88, 41, 73, 95, 54] },
    { name: "Sales", data: [78, 35, 66, 91, 48, 82] },
    { name: "IT", data: [51, 74, 93, 29, 68, 57] },
  ],
  [
    { name: "Marketing", data: [91, 47, 76, 58, 33, 84] },
    { name: "Sales", data: [44, 93, 52, 69, 87, 31] },
    { name: "IT", data: [83, 56, 38, 94, 72, 49] },
  ],
  [
    { name: "Marketing", data: [37, 69, 92, 45, 81, 63] },
    { name: "Sales", data: [86, 58, 34, 77, 61, 95] },
    { name: "IT", data: [64, 89, 55, 42, 97, 76] },
  ],
];
