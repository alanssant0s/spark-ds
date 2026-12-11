import type { LngLat } from "@/screens/plugins/parts/maps/geo";
import type { MarkerTone } from "@/screens/plugins/parts/maps/MapMarker";

export const LEAFLET_MAP_HEIGHT_PX = 300;
/** Posição padrão (Londres), a mesma do quick start do Leaflet. */
export const LONDON_CENTER: LngLat = [-0.09, 51.505];

export type LeafletCardCopy = { title: string; description: string };

export const LEAFLET_COPY = {
  basic: { title: "Basic Map", description: "A simple Leaflet map centered with default tile layer and controls." },
  shapes: { title: "Marker Circle & Polygon", description: "Shows how to add interactive markers, circles, and polygons on the map." },
  draggable: { title: "Draggable Marker With Popup", description: "Allows dragging a marker with a popup that displays dynamic content." },
  location: { title: "User Location", description: "Uses the browser's geolocation API to show the user's current location." },
  icons: { title: "Custom Icons", description: "Demonstrates using custom image icons for Leaflet map markers." },
  layers: { title: "Layer Control", description: "Toggles between multiple map layers or overlays using Leaflet’s layer control." },
  choropleth: { title: "Interactive Choropleth Map", description: "Displays region-based data using GeoJSON and interactive color scales." },
} satisfies Record<string, LeafletCardCopy>;

export const SHAPES = {
  marker: { position: [-0.09, 51.5] as LngLat, popup: "Hello world! I am a popup." },
  circle: { position: [-0.11, 51.508] as LngLat, radiusMeters: 500, popup: "I am a circle." },
  polygon: {
    ring: [[-0.08, 51.509], [-0.06, 51.503], [-0.047, 51.51]] as LngLat[],
    popup: "I am a polygon.",
  },
} as const;

export type LeafMarkerData = { id: string; label: string; position: LngLat; tone: MarkerTone };

export const LEAF_MARKERS: LeafMarkerData[] = [
  { id: "green", label: "I am a green leaf.", position: [-0.09, 51.5], tone: "success" },
  { id: "red", label: "I am a red leaf.", position: [-0.083, 51.495], tone: "danger" },
  { id: "orange", label: "I am an orange leaf.", position: [-0.1, 51.49], tone: "warning" },
];

export const BASE_LAYERS = [
  { id: "road", label: "Streets" },
  { id: "satellite", label: "Satellite" },
  { id: "dark", label: "Dark" },
] as const;

export const OVERLAY_LAYERS = [
  { id: "landmarks", label: "Landmarks" },
  { id: "circle", label: "Coverage circle" },
] as const;

export const LANDMARKS: { id: string; label: string; position: LngLat }[] = [
  { id: "tower", label: "Tower Bridge", position: [-0.0754, 51.5055] },
  { id: "st-pauls", label: "St Paul's Cathedral", position: [-0.0984, 51.5138] },
  { id: "eye", label: "London Eye", position: [-0.1196, 51.5033] },
];
