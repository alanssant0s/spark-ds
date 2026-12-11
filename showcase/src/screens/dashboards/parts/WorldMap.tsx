import {
  HIGHLIGHT_REGIONS,
  WORLD_LAND,
  type HighlightCode,
  type LonLat,
  type MapMarker,
  type MapRoute,
} from "@/data/dashboards/worldMap";

/**
 * Projeção de Mercator em graus (x = longitude, y = raio * ln(tan(45° + lat/2))).
 * Janela visível: longitudes -170..170 e latitudes 80..-58.
 */
const RADIANS_PER_DEGREE = Math.PI / 180;
const DEGREES_PER_RADIAN = 180 / Math.PI;
const VIEW_MIN_X = -170;
const VIEW_MIN_Y = -140;
const VIEW_WIDTH = 340;
const VIEW_HEIGHT = 212;
const MARKER_RADIUS = 4;
const MARKER_HALO_RADIUS = 7;
const ROUTE_DASH = "1 2 3 4";
const ROUTE_CURVE_LIFT = 0.18;

function toPoint([lon, lat]: LonLat): { x: number; y: number } {
  const mercator = Math.log(Math.tan(Math.PI / 4 + (lat * RADIANS_PER_DEGREE) / 2));
  return { x: lon, y: -mercator * DEGREES_PER_RADIAN };
}

function polygonPoints(outline: readonly LonLat[]): string {
  return outline
    .map((coords) => {
      const { x, y } = toPoint(coords);
      return `${x},${y}`;
    })
    .join(" ");
}

function routePath(from: LonLat, to: LonLat): string {
  const start = toPoint(from);
  const end = toPoint(to);
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2 - Math.abs(end.x - start.x) * ROUTE_CURVE_LIFT;
  return `M${start.x},${start.y} Q${midX},${midY} ${end.x},${end.y}`;
}

export type WorldMapProps = {
  markers?: readonly MapMarker[];
  routes?: readonly MapRoute[];
  highlights?: readonly HighlightCode[];
  label: string;
  /** Altura fixa do contêiner (206px no Paces); o mapa fica centralizado dentro dela. */
  height?: number;
};

/**
 * Mapa-múndi estático em SVG (substitui o jsvectormap do tema, que não existe no DS).
 * Continentes simplificados em cinza claro, países em destaque na cor primária,
 * marcadores na cor secundária e rotas tracejadas.
 */
export function WorldMap({ markers = [], routes = [], highlights = [], label, height }: WorldMapProps) {
  const byName = new Map(markers.map((marker) => [marker.name, marker.coords]));
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`${VIEW_MIN_X} ${VIEW_MIN_Y} ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      style={height === undefined ? undefined : { height }}
      className={height === undefined ? "h-auto w-full" : "w-full"}
    >
      <g className="fill-ds-ink-muted-48/30 stroke-ds-ink-muted-48/30" strokeWidth={0.25}>
        {WORLD_LAND.map((region) => (
          <polygon key={region.id} points={polygonPoints(region.outline)} />
        ))}
      </g>
      <g className="fill-ds-primary stroke-ds-primary" strokeWidth={0.25}>
        {highlights.map((code) => (
          <polygon key={code} points={polygonPoints(HIGHLIGHT_REGIONS[code])} />
        ))}
      </g>
      <g className="fill-none stroke-ds-secondary" strokeWidth={0.5} strokeDasharray={ROUTE_DASH}>
        {routes.map((route) => {
          const from = byName.get(route.from);
          const to = byName.get(route.to);
          return from && to ? <path key={`${route.from}-${route.to}`} d={routePath(from, to)} /> : null;
        })}
      </g>
      <g>
        {markers.map((marker) => {
          const { x, y } = toPoint(marker.coords);
          return (
            <g key={marker.name}>
              <title>{marker.name}</title>
              <circle cx={x} cy={y} r={MARKER_HALO_RADIUS} className="fill-ds-secondary/25" />
              <circle cx={x} cy={y} r={MARKER_RADIUS} className="fill-ds-secondary stroke-white" strokeWidth={1} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
