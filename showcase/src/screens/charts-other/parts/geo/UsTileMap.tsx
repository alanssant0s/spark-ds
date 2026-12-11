import type { CSSProperties, ReactNode } from "react";
import { US_GRID_COLUMNS, US_GRID_ROWS, type UsState } from "@/data/charts-other/echartGeoMap";
import { MAP_HEIGHT_PX, MapFrame, type MapTooltipApi } from "./MapFrame";

export const TILE_SIZE = 60;
const TILE_GAP = 4;
const TILE_RADIUS = 6;
const LABEL_BASELINE_OFFSET = 5;

export type TileCenter = { x: number; y: number };

/** Centro de um tile na grade. */
export function tileCenter(state: UsState): TileCenter {
  return { x: state.col * TILE_SIZE + TILE_SIZE / 2, y: state.row * TILE_SIZE + TILE_SIZE / 2 };
}

type UsTileMapProps = {
  states: readonly UsState[];
  /** Classe Tailwind de preenchimento (token `ds-*`); usada quando `fillFor` não é passado. */
  fillClassName?: string;
  /** Cor dinâmica por estado (escala de valores). */
  fillFor?: (state: UsState) => string;
  tooltipContent: (state: UsState) => ReactNode;
  /** Camada extra desenhada sobre os tiles (ex.: pizzas). */
  overlay?: (tooltip: MapTooltipApi) => ReactNode;
  labelClassName?: string;
};

/**
 * Mapa dos EUA em grade de tiles (um quadrado por estado): visual de coroplético
 * feito à mão, sem GeoJSON. Cada tile responde a hover/foco com tooltip.
 */
export function UsTileMap({
  states,
  fillClassName = "fill-ds-info",
  fillFor,
  tooltipContent,
  overlay,
  labelClassName = "fill-ds-canvas",
}: UsTileMapProps) {
  const width = US_GRID_COLUMNS * TILE_SIZE;
  const height = US_GRID_ROWS * TILE_SIZE;
  return (
    <MapFrame>
      {(tooltip) => (
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="United States map" className="w-full" style={{ height: MAP_HEIGHT_PX }}>
          {states.map((state) => (
            <g
              key={state.abbr}
              tabIndex={0}
              aria-label={state.name}
              className="cursor-pointer outline-none [&:hover>rect]:fill-ds-warning [&:focus-visible>rect]:fill-ds-warning"
              style={fillFor ? ({ "--tile-fill": fillFor(state) } as CSSProperties) : undefined}
              onMouseMove={(event) => tooltip.show(event, tooltipContent(state))}
              onMouseLeave={tooltip.hide}
            >
              <rect
                x={state.col * TILE_SIZE + TILE_GAP / 2}
                y={state.row * TILE_SIZE + TILE_GAP / 2}
                width={TILE_SIZE - TILE_GAP}
                height={TILE_SIZE - TILE_GAP}
                rx={TILE_RADIUS}
                className={`transition-colors ${fillFor ? "fill-(--tile-fill)" : fillClassName}`}
              />
              <text
                x={tileCenter(state).x}
                y={tileCenter(state).y + LABEL_BASELINE_OFFSET}
                textAnchor="middle"
                className={`pointer-events-none font-ds-text text-[14px] font-semibold ${labelClassName}`}
              >
                {state.abbr}
              </text>
            </g>
          ))}
          {overlay?.(tooltip)}
        </svg>
      )}
    </MapFrame>
  );
}
