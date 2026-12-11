import type { LngLat } from "@/screens/plugins/parts/maps/geo";

export type CityScene = {
  id: string;
  /** Centro geográfico da cena (lng, lat). */
  center: LngLat;
  /** Ângulo (graus) da grade de quarteirões. */
  gridAngle: number;
  /** Lado do módulo da grade (quarteirão + rua), em unidades de mundo. */
  gridStep: number;
  /** Caminhos preenchidos de água (aceitam furos via `evenodd`). */
  waterAreas: string[];
  /** Rios desenhados como traço grosso. */
  rivers: { d: string; width: number }[];
  parks: string[];
  /** Avenidas principais. */
  avenues: string[];
};

export const CITY_WORLD = { width: 1000, height: 700 } as const;
/** Unidades de mundo por grau de latitude: define a escala geográfica das cenas. */
export const CITY_UNITS_PER_DEGREE = 9000;

export const PARIS_SCENE: CityScene = {
  id: "paris",
  center: [2.2945, 48.8584],
  gridAngle: 18,
  gridStep: 64,
  waterAreas: [],
  rivers: [{ d: "M-50 430 C 150 360 300 520 470 470 S 760 250 1060 330", width: 46 }],
  parks: ["M420 250 L520 215 L545 290 L445 325 Z", "M100 120 L260 100 L280 200 L120 230 Z"],
  avenues: ["M0 200 L1000 520", "M300 0 L560 700", "M820 0 L640 700"],
};

export const NEW_YORK_SCENE: CityScene = {
  id: "new-york",
  center: [-74.0445, 40.6892],
  gridAngle: -29,
  gridStep: 54,
  waterAreas: [
    "M260 -10 L760 -10 L720 710 L330 710 Z M450 330 L520 318 L548 372 L500 410 L452 384 Z",
  ],
  rivers: [],
  parks: ["M452 336 L514 324 L538 372 L498 400 L456 380 Z"],
  avenues: ["M0 120 L260 180", "M760 160 L1000 90", "M730 520 L1000 560"],
};

export const SYDNEY_SCENE: CityScene = {
  id: "sydney",
  center: [151.2153, -33.8568],
  gridAngle: 8,
  gridStep: 62,
  waterAreas: [
    "M-10 -10 H1010 V280 C 880 240 760 330 690 410 C 640 470 560 440 520 405 C 470 360 350 395 240 350 C 150 315 60 335 -10 322 Z",
  ],
  rivers: [],
  parks: ["M120 470 L300 440 L330 560 L150 600 Z", "M720 520 L880 500 L900 610 L740 640 Z"],
  avenues: ["M0 560 L1000 480", "M420 700 L560 450", "M860 700 L700 460"],
};

export const LONDON_SCENE: CityScene = {
  id: "london",
  center: [-0.09, 51.505],
  gridAngle: 12,
  gridStep: 60,
  waterAreas: [],
  rivers: [{ d: "M-60 400 C 140 350 280 470 430 420 S 690 300 1060 380", width: 44 }],
  parks: ["M120 130 L330 100 L360 210 L150 250 Z", "M640 470 L860 440 L880 560 L670 590 Z"],
  avenues: ["M0 560 L1000 300", "M240 0 L420 700", "M760 0 L620 700"],
};
