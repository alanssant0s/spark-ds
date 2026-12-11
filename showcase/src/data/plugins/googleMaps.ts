import type { MapTheme } from "@/screens/plugins/parts/maps/mapPalettes";
import { NEW_YORK_SCENE, PARIS_SCENE, SYDNEY_SCENE, type CityScene } from "./mapScenes";

export type GoogleMapSpec = {
  id: string;
  title: string;
  description: string;
  scene: CityScene;
  theme: MapTheme;
  place: { name: string; address: string };
  /** Posição do pino em unidades de mundo. */
  pin: { x: number; y: number };
  /** Zoom inicial (nível), 0 = enquadramento padrão. */
  initialLevel: number;
};

export const GOOGLE_MAP_HEIGHT_PX = 360;

export const GOOGLE_MAPS: GoogleMapSpec[] = [
  {
    id: "basic",
    title: "Basic Google Map",
    description: "Displays a basic embedded Google Map.",
    scene: PARIS_SCENE,
    theme: "road",
    place: { name: "Eiffel Tower", address: "Champ de Mars, 5 Av. Anatole France, 75007 Paris, France" },
    pin: { x: 500, y: 350 },
    initialLevel: 0,
  },
  {
    id: "street-view",
    title: "Street View Google Map",
    description: "Displays a satellite-styled view of the map.",
    scene: NEW_YORK_SCENE,
    theme: "satellite",
    place: { name: "Statue of Liberty", address: "New York, NY 10004, United States" },
    pin: { x: 496, y: 366 },
    initialLevel: 1,
  },
  {
    id: "dark",
    title: "Dark Google Map",
    description: "A dark-mode styled map using CSS filters.",
    scene: SYDNEY_SCENE,
    theme: "dark",
    place: { name: "Sydney Opera House", address: "Bennelong Point, Sydney NSW 2000, Australia" },
    pin: { x: 560, y: 470 },
    initialLevel: 0,
  },
];
