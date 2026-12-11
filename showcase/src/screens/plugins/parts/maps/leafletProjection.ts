import { CITY_UNITS_PER_DEGREE, CITY_WORLD, LONDON_SCENE } from "@/data/plugins/mapScenes";
import { createLocalProjection } from "./geo";

/** Projeção única das cenas Leaflet (Londres). */
export const LONDON_PROJECTION = createLocalProjection({
  center: LONDON_SCENE.center,
  world: CITY_WORLD,
  unitsPerDegree: CITY_UNITS_PER_DEGREE,
});
