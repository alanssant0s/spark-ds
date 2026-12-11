import {
  ICELAND_BASE_RADIUS,
  ICELAND_OUTLINE,
  ICELAND_POINTS,
  ICELAND_RADIUS_FACTOR,
  ICELAND_VALUE_SCALE,
  ICELAND_VIEW_BOX,
} from "@/data/charts-other/echartGeoMap";
import { MAP_HEIGHT_PX, MapFrame } from "./MapFrame";

const PERCENT = 100;

/** "GEO SVG Scatter": silhueta da Islândia com pontos pulsantes (effectScatter) e tooltip com o valor. */
export function IcelandMap() {
  return (
    <MapFrame>
      {(tooltip) => (
        <svg viewBox={ICELAND_VIEW_BOX} role="img" aria-label="Iceland scatter map" className="w-full" style={{ height: MAP_HEIGHT_PX }}>
          <path d={ICELAND_OUTLINE} className="fill-ds-surface-pearl stroke-ds-hairline" strokeWidth={4} strokeLinejoin="round" />
          {ICELAND_POINTS.map((point) => {
            const radius = ((point.value / PERCENT) * ICELAND_RADIUS_FACTOR + ICELAND_BASE_RADIUS) * ICELAND_VALUE_SCALE;
            return (
              <g
                key={`${point.x}-${point.y}`}
                tabIndex={0}
                aria-label={`Value ${point.value}`}
                className="cursor-pointer outline-none"
                onMouseMove={(event) => tooltip.show(event, `Value: ${point.value}`)}
                onMouseLeave={tooltip.hide}
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={radius}
                  className="animate-ping fill-ds-danger opacity-40"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
                <circle cx={point.x} cy={point.y} r={radius * 0.6} className="fill-ds-danger" />
              </g>
            );
          })}
        </svg>
      )}
    </MapFrame>
  );
}
