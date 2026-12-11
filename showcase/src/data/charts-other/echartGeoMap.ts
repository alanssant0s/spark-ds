import { createSeededRandom, randomIntBetween } from "./seeded";

/** Região do mapa-múndi estilizado (polígono em um viewBox 1000 x 500). */
export type WorldRegion = { name: string; path: string };

export const WORLD_VIEW_BOX = "0 0 1000 500";

export const WORLD_REGIONS: WorldRegion[] = [
  { name: "North America", path: "M60 70 L160 40 L260 50 L300 90 L290 150 L250 190 L235 230 L215 215 L160 190 L110 150 L70 110 Z" },
  { name: "Greenland", path: "M330 35 L400 25 L430 50 L395 95 L350 80 Z" },
  { name: "South America", path: "M230 250 L290 245 L340 280 L330 340 L300 420 L275 440 L255 380 L235 320 Z" },
  { name: "Europe", path: "M470 70 L540 55 L580 75 L565 115 L520 130 L480 120 Z" },
  { name: "Africa", path: "M480 150 L560 145 L600 190 L590 260 L550 330 L520 335 L500 270 L470 200 Z" },
  { name: "Asia", path: "M580 60 L700 40 L840 55 L900 100 L860 160 L790 170 L740 230 L700 210 L650 160 L600 150 L585 110 Z" },
  { name: "Oceania", path: "M790 300 L880 290 L910 340 L860 370 L800 350 Z" },
];

/** Estado (ou território) no mapa em grade: posição em linha/coluna. */
export type UsState = {
  abbr: string;
  name: string;
  population: number;
  row: number;
  col: number;
};

export const US_GRID_ROWS = 8;
export const US_GRID_COLUMNS = 11;

/** Populações do ECharts, na grade de tiles (um tile por estado). */
export const US_STATES: UsState[] = [
  { abbr: "AK", name: "Alaska", population: 731449, row: 0, col: 0 },
  { abbr: "ME", name: "Maine", population: 1329192, row: 0, col: 10 },
  { abbr: "WI", name: "Wisconsin", population: 5726398, row: 1, col: 5 },
  { abbr: "VT", name: "Vermont", population: 626011, row: 1, col: 9 },
  { abbr: "NH", name: "New Hampshire", population: 1320718, row: 1, col: 10 },
  { abbr: "WA", name: "Washington", population: 6897012, row: 2, col: 0 },
  { abbr: "ID", name: "Idaho", population: 1595728, row: 2, col: 1 },
  { abbr: "MT", name: "Montana", population: 1005141, row: 2, col: 2 },
  { abbr: "ND", name: "North Dakota", population: 699628, row: 2, col: 3 },
  { abbr: "MN", name: "Minnesota", population: 5379139, row: 2, col: 4 },
  { abbr: "IL", name: "Illinois", population: 12875255, row: 2, col: 5 },
  { abbr: "MI", name: "Michigan", population: 9883360, row: 2, col: 6 },
  { abbr: "NY", name: "New York", population: 19570261, row: 2, col: 7 },
  { abbr: "MA", name: "Massachusetts", population: 6646144, row: 2, col: 8 },
  { abbr: "OR", name: "Oregon", population: 3899353, row: 3, col: 0 },
  { abbr: "NV", name: "Nevada", population: 2758931, row: 3, col: 1 },
  { abbr: "WY", name: "Wyoming", population: 576412, row: 3, col: 2 },
  { abbr: "SD", name: "South Dakota", population: 833354, row: 3, col: 3 },
  { abbr: "IA", name: "Iowa", population: 3074186, row: 3, col: 4 },
  { abbr: "IN", name: "Indiana", population: 6537334, row: 3, col: 5 },
  { abbr: "OH", name: "Ohio", population: 11544225, row: 3, col: 6 },
  { abbr: "PA", name: "Pennsylvania", population: 12763536, row: 3, col: 7 },
  { abbr: "NJ", name: "New Jersey", population: 8864590, row: 3, col: 8 },
  { abbr: "CT", name: "Connecticut", population: 3590347, row: 3, col: 9 },
  { abbr: "RI", name: "Rhode Island", population: 1050292, row: 3, col: 10 },
  { abbr: "CA", name: "California", population: 38041430, row: 4, col: 0 },
  { abbr: "UT", name: "Utah", population: 2855287, row: 4, col: 1 },
  { abbr: "CO", name: "Colorado", population: 5187582, row: 4, col: 2 },
  { abbr: "NE", name: "Nebraska", population: 1855525, row: 4, col: 3 },
  { abbr: "MO", name: "Missouri", population: 6021988, row: 4, col: 4 },
  { abbr: "KY", name: "Kentucky", population: 4380415, row: 4, col: 5 },
  { abbr: "WV", name: "West Virginia", population: 1855413, row: 4, col: 6 },
  { abbr: "VA", name: "Virginia", population: 8185867, row: 4, col: 7 },
  { abbr: "MD", name: "Maryland", population: 5884563, row: 4, col: 8 },
  { abbr: "DE", name: "Delaware", population: 917092, row: 4, col: 9 },
  { abbr: "AZ", name: "Arizona", population: 6553255, row: 5, col: 1 },
  { abbr: "NM", name: "New Mexico", population: 2085538, row: 5, col: 2 },
  { abbr: "KS", name: "Kansas", population: 2885905, row: 5, col: 3 },
  { abbr: "AR", name: "Arkansas", population: 2949131, row: 5, col: 4 },
  { abbr: "TN", name: "Tennessee", population: 6456243, row: 5, col: 5 },
  { abbr: "NC", name: "North Carolina", population: 9752073, row: 5, col: 6 },
  { abbr: "SC", name: "South Carolina", population: 4723723, row: 5, col: 7 },
  { abbr: "DC", name: "District of Columbia", population: 632323, row: 5, col: 8 },
  { abbr: "OK", name: "Oklahoma", population: 3814820, row: 6, col: 3 },
  { abbr: "LA", name: "Louisiana", population: 4601893, row: 6, col: 4 },
  { abbr: "MS", name: "Mississippi", population: 2984926, row: 6, col: 5 },
  { abbr: "AL", name: "Alabama", population: 4822023, row: 6, col: 6 },
  { abbr: "GA", name: "Georgia", population: 9919945, row: 6, col: 7 },
  { abbr: "HI", name: "Hawaii", population: 1392313, row: 7, col: 0 },
  { abbr: "TX", name: "Texas", population: 26059203, row: 7, col: 3 },
  { abbr: "FL", name: "Florida", population: 19317568, row: 7, col: 8 },
  { abbr: "PR", name: "Puerto Rico", population: 3667084, row: 7, col: 10 },
];

export const POPULATION_MIN = 500_000;
export const POPULATION_MAX = 38_000_000;

/** Estados que recebem uma mini pizza (Alabama, Nevada, Texas, Maine) e o raio relativo ao tile. */
export const PIE_STATES: ReadonlyArray<{ abbr: string; radiusRatio: number }> = [
  { abbr: "AL", radiusRatio: 0.9 },
  { abbr: "NV", radiusRatio: 1.25 },
  { abbr: "TX", radiusRatio: 1.45 },
  { abbr: "ME", radiusRatio: 0.7 },
];
export const PIE_CATEGORIES = ["Category A", "Category B", "Category C", "Category D"];
const PIE_SEED = 505;
const PIE_MAX = 100;

/** Valores determinísticos das mini pizzas por estado. */
export const PIE_VALUES: Record<string, number[]> = Object.fromEntries(
  PIE_STATES.map(({ abbr }, index) => {
    const random = createSeededRandom(PIE_SEED + index);
    return [abbr, PIE_CATEGORIES.map(() => randomIntBetween(random, 5, PIE_MAX))];
  }),
);

/** Cidades do mapa SVG da Islândia (x, y, valor) — as coordenadas do ECharts. */
export const ICELAND_VIEW_BOX = "0 0 1700 1400";
export const ICELAND_OUTLINE =
  "M260 640 L400 480 L560 420 L760 400 L900 340 L1100 380 L1250 330 L1450 400 L1560 520 L1520 700 L1440 850 L1380 980 L1200 1090 L1000 1210 L860 1260 L700 1230 L560 1150 L480 1020 L330 900 L240 760 Z";
export const ICELAND_POINTS: ReadonlyArray<{ x: number; y: number; value: number }> = [
  { x: 488.2358421078053, y: 459.70913833075736, value: 100 },
  { x: 770.3415644319939, y: 757.9672194986475, value: 30 },
  { x: 1180.0329284196291, y: 743.6141808346214, value: 80 },
  { x: 894.03790632245, y: 1188.1985153835008, value: 61 },
  { x: 1372.98925630313, y: 477.3839988649537, value: 70 },
  { x: 1378.62251255796, y: 935.6708486282843, value: 81 },
];
export const ICELAND_VALUE_SCALE = 3;
export const ICELAND_BASE_RADIUS = 5;
export const ICELAND_RADIUS_FACTOR = 15;
