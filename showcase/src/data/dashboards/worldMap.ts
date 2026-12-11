/** Par [longitude, latitude]. */
export type LonLat = readonly [number, number];

export type MapRegion = {
  id: string;
  /** Contorno simplificado do continente ou país. */
  outline: readonly LonLat[];
};

export type MapMarker = {
  name: string;
  coords: LonLat;
};

export type MapRoute = {
  from: string;
  to: string;
};

const AUSTRALIA: readonly LonLat[] = [
  [114, -22], [122, -18], [131, -12], [142, -11], [153, -26], [150, -37], [140, -38], [130, -32], [115, -34],
];

const UNITED_STATES: readonly LonLat[] = [
  [-125, 49], [-95, 49], [-83, 46], [-67, 45], [-76, 38], [-81, 30], [-80, 25], [-90, 29], [-97, 26], [-105, 30],
  [-117, 32], [-124, 40],
];

const CANADA: readonly LonLat[] = [
  [-141, 69], [-120, 72], [-95, 72], [-80, 70], [-62, 60], [-55, 50], [-67, 45], [-83, 46], [-95, 49], [-125, 49],
  [-135, 58], [-141, 60],
];

const RUSSIA: readonly LonLat[] = [
  [30, 70], [60, 73], [100, 77], [140, 72], [180, 68], [170, 60], [155, 57], [142, 52], [135, 43], [120, 50],
  [90, 50], [60, 52], [40, 48], [30, 58],
];

const INDIA: readonly LonLat[] = [
  [68, 24], [73, 32], [78, 35], [88, 28], [97, 28], [92, 22], [88, 22], [80, 10], [73, 20],
];

/** Continentes simplificados que formam o plano de fundo do mapa. */
export const WORLD_LAND: readonly MapRegion[] = [
  {
    id: "north-america",
    outline: [
      [-168, 66], [-140, 70], [-120, 72], [-95, 72], [-80, 70], [-62, 60], [-55, 50], [-67, 45], [-76, 38],
      [-81, 30], [-80, 25], [-90, 29], [-97, 26], [-105, 22], [-110, 24], [-117, 32], [-124, 40], [-125, 49],
      [-135, 58], [-150, 60], [-165, 60],
    ],
  },
  {
    id: "greenland",
    outline: [[-73, 78], [-55, 82], [-25, 82], [-20, 72], [-40, 62], [-50, 65], [-60, 70]],
  },
  {
    id: "south-america",
    outline: [
      [-78, 8], [-62, 11], [-50, 0], [-35, -6], [-40, -22], [-48, -28], [-58, -38], [-65, -42], [-68, -52],
      [-72, -50], [-73, -40], [-71, -18], [-81, -6], [-80, 2],
    ],
  },
  {
    id: "europe",
    outline: [
      [-10, 36], [-9, 43], [-2, 48], [-5, 50], [5, 53], [10, 57], [8, 63], [20, 70], [30, 70], [40, 66], [30, 58],
      [40, 48], [30, 45], [28, 41], [22, 37], [12, 38], [3, 42],
    ],
  },
  {
    id: "africa",
    outline: [
      [-17, 21], [-10, 30], [-5, 36], [10, 37], [22, 32], [32, 31], [35, 28], [43, 12], [51, 12], [40, -3],
      [40, -15], [33, -26], [20, -35], [15, -28], [12, -12], [9, 4], [-8, 4], [-17, 14],
    ],
  },
  {
    id: "asia",
    outline: [
      [30, 70], [60, 73], [100, 77], [140, 72], [180, 68], [170, 60], [155, 57], [142, 52], [135, 43], [127, 38],
      [122, 30], [120, 22], [108, 18], [105, 9], [100, 3], [95, 16], [88, 22], [80, 10], [73, 20], [67, 25],
      [57, 25], [57, 18], [44, 12], [35, 28], [34, 32], [36, 36], [28, 41], [40, 48], [40, 66],
    ],
  },
  { id: "australia", outline: AUSTRALIA },
  { id: "japan", outline: [[130, 31], [141, 36], [145, 44], [141, 43], [135, 35]] },
  { id: "united-kingdom", outline: [[-6, 50], [2, 52], [-3, 58], [-6, 56]] },
];

/** Países destacáveis (equivalente a `selectedRegions` do jsvectormap). */
export const HIGHLIGHT_REGIONS: Readonly<Record<"US" | "CA" | "RU" | "IN" | "AU", readonly LonLat[]>> = {
  US: UNITED_STATES,
  CA: CANADA,
  RU: RUSSIA,
  IN: INDIA,
  AU: AUSTRALIA,
};

export type HighlightCode = keyof typeof HIGHLIGHT_REGIONS;

/** Marcadores e rotas do mapa "Revenue By Locations" (dashboard Ecommerce). */
export const REVENUE_MARKERS: readonly MapMarker[] = [
  { name: "Australia", coords: [133.7751, -25.2744] },
  { name: "India", coords: [78.9629, 20.5937] },
  { name: "Japan", coords: [138.2529, 36.2048] },
  { name: "South Africa", coords: [22.9375, -30.5595] },
  { name: "Germany", coords: [10.4515, 51.1657] },
  { name: "United Kingdom", coords: [-3.436, 55.3781] },
  { name: "Mexico", coords: [-102.5528, 23.6345] },
  { name: "Argentina", coords: [-63.6167, -38.4161] },
  { name: "Saudi Arabia", coords: [45.0792, 23.8859] },
  { name: "Indonesia", coords: [113.9213, -0.7893] },
];

export const REVENUE_ROUTES: readonly MapRoute[] = [
  { from: "India", to: "Australia" },
  { from: "Japan", to: "Germany" },
  { from: "Mexico", to: "United Kingdom" },
  { from: "Argentina", to: "South Africa" },
  { from: "Saudi Arabia", to: "India" },
  { from: "Indonesia", to: "Japan" },
  { from: "United Kingdom", to: "Germany" },
  { from: "Australia", to: "Indonesia" },
];
