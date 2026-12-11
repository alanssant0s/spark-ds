import { PIE_CATEGORIES, PIE_STATES, PIE_VALUES, US_STATES } from "@/data/charts-other/echartGeoMap";
import type { ChartRoles } from "@/data/charts-other/chartRoles";
import type { MapTooltipApi } from "./MapFrame";
import { TILE_SIZE, tileCenter } from "./UsTileMap";

const FULL_TURN = Math.PI * 2;
const START_ANGLE = -Math.PI / 2;
const SLICE_STROKE_WIDTH = 1.5;

/** Cores das quatro categorias das pizzas (a mesma ordem da legenda). */
export function pieCategoryColors(roles: ChartRoles): string[] {
  return [roles.primary, roles.alpha, roles.gamma, roles.beta];
}

/** Caminho SVG de uma fatia circular entre dois ângulos. */
function slicePath(cx: number, cy: number, radius: number, from: number, to: number): string {
  const largeArc = to - from > Math.PI ? 1 : 0;
  const start = { x: cx + radius * Math.cos(from), y: cy + radius * Math.sin(from) };
  const end = { x: cx + radius * Math.cos(to), y: cy + radius * Math.sin(to) };
  return `M${cx} ${cy} L${start.x} ${start.y} A${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

type UsPieOverlayProps = {
  colors: string[];
  tooltip: MapTooltipApi;
};

/** Mini pizzas sobre Alabama, Nevada, Texas e Maine, com tooltip por fatia. */
export function UsPieOverlay({ colors, tooltip }: UsPieOverlayProps) {
  return (
    <g>
      {PIE_STATES.map(({ abbr, radiusRatio }) => {
        const state = US_STATES.find((candidate) => candidate.abbr === abbr);
        if (!state) return null;
        const center = tileCenter(state);
        const radius = (TILE_SIZE / 2) * radiusRatio;
        const values = PIE_VALUES[abbr];
        const total = values.reduce((sum, value) => sum + value, 0);
        let cursor = START_ANGLE;
        return (
          <g key={abbr}>
            {values.map((value, index) => {
              const from = cursor;
              cursor += (value / total) * FULL_TURN;
              return (
                <path
                  key={PIE_CATEGORIES[index]}
                  d={slicePath(center.x, center.y, radius, from, cursor)}
                  fill={colors[index]}
                  className="cursor-pointer stroke-ds-canvas"
                  strokeWidth={SLICE_STROKE_WIDTH}
                  onMouseMove={(event) =>
                    tooltip.show(event, `${PIE_CATEGORIES[index]}: ${value} (${((value / total) * 100).toFixed(1)}%)`)
                  }
                  onMouseLeave={tooltip.hide}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
}
