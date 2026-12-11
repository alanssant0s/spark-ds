export type LngLat = readonly [lng: number, lat: number];
export type Point = { x: number; y: number };
export type WorldBounds = { width: number; height: number };

export type Projection = {
  world: WorldBounds;
  project: (position: LngLat) => Point;
  unproject: (point: Point) => LngLat;
};

const DEGREES_TO_RADIANS = Math.PI / 180;
const DEFAULT_TARGET_SIZE = 1000;
const DEFAULT_PADDING = 40;

type FitOptions = {
  /** Maior dimensão do mundo em unidades de SVG. */
  targetSize?: number;
  padding?: number;
  /** Corrige a largura por cos(latitude média). `false` = equiretangular puro (mapa-múndi). */
  correctAspect?: boolean;
};

/** Projeção equiretangular ajustada ao retângulo que contém os pontos dados. */
export function fitProjection(positions: LngLat[], options: FitOptions = {}): Projection {
  const { targetSize = DEFAULT_TARGET_SIZE, padding = DEFAULT_PADDING, correctAspect = true } = options;
  const lngs = positions.map(([lng]) => lng);
  const lats = positions.map(([, lat]) => lat);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const aspect = correctAspect ? Math.cos(((minLat + maxLat) / 2) * DEGREES_TO_RADIANS) : 1;
  const widthDegrees = (maxLng - minLng) * aspect;
  const heightDegrees = maxLat - minLat;
  const scale = (targetSize - padding * 2) / Math.max(widthDegrees, heightDegrees);
  return {
    world: { width: widthDegrees * scale + padding * 2, height: heightDegrees * scale + padding * 2 },
    project: ([lng, lat]) => ({ x: padding + (lng - minLng) * aspect * scale, y: padding + (maxLat - lat) * scale }),
    unproject: ({ x, y }) => [minLng + (x - padding) / (aspect * scale), maxLat - (y - padding) / scale],
  };
}

type LocalOptions = {
  center: LngLat;
  world: WorldBounds;
  /** Unidades de SVG por grau de latitude (define o "nível de zoom" da cena). */
  unitsPerDegree: number;
};

/** Projeção local centrada em `center`, usada pelas cenas de cidade. */
export function createLocalProjection({ center, world, unitsPerDegree }: LocalOptions): Projection {
  const [centerLng, centerLat] = center;
  const aspect = Math.cos(centerLat * DEGREES_TO_RADIANS);
  const originX = world.width / 2;
  const originY = world.height / 2;
  return {
    world,
    project: ([lng, lat]) => ({
      x: originX + (lng - centerLng) * aspect * unitsPerDegree,
      y: originY - (lat - centerLat) * unitsPerDegree,
    }),
    unproject: ({ x, y }) => [
      centerLng + (x - originX) / (aspect * unitsPerDegree),
      centerLat - (y - originY) / unitsPerDegree,
    ],
  };
}

/** `M x y L x y … Z` de um anel já projetado. */
export function ringPath(points: Point[]): string {
  return `${points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ")} Z`;
}

export function projectRing(projection: Projection, ring: readonly LngLat[]): string {
  return ringPath(ring.map((position) => projection.project(position)));
}

const METERS_PER_DEGREE_LAT = 111_320;

/** Converte metros em unidades de SVG para uma projeção local. */
export function metersToUnits(meters: number, unitsPerDegree: number): number {
  return (meters / METERS_PER_DEGREE_LAT) * unitsPerDegree;
}
