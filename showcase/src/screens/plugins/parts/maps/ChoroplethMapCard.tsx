import { useState } from "react";
import {
  DENSITY_BREAKS,
  TILE_GRID_COLUMNS,
  TILE_GRID_ROWS,
  US_STATE_TILES,
  densityBreak,
  densityColor,
  type StateTile,
} from "@/data/plugins/usDensity";
import { LEAFLET_COPY, LEAFLET_MAP_HEIGHT_PX } from "@/data/plugins/leafletMaps";
import { LeafletCard } from "./LeafletCard";
import { MapPanel } from "./MapControls";
import { SvgMap } from "./SvgMap";

const TILE_SIZE = 64;
const TILE_GAP = 6;
const GRID_MARGIN = 24;
const WORLD = {
  width: TILE_GRID_COLUMNS * TILE_SIZE + GRID_MARGIN * 2,
  height: TILE_GRID_ROWS * TILE_SIZE + GRID_MARGIN * 2,
};
const LABEL_FONT_SIZE = 18;

const tileOrigin = (tile: StateTile) => ({
  x: GRID_MARGIN + tile.col * TILE_SIZE + TILE_GAP / 2,
  y: GRID_MARGIN + tile.row * TILE_SIZE + TILE_GAP / 2,
});

function legendLabel(limit: number, index: number): string {
  const upper = DENSITY_BREAKS[index - 1];
  return upper === undefined ? `> ${limit}` : `${limit} – ${upper}`;
}

/** Coroplético: grade de tiles por estado, hover com densidade e legenda de faixas. */
export function ChoroplethMapCard() {
  const [active, setActive] = useState<StateTile | null>(null);

  return (
    <LeafletCard copy={LEAFLET_COPY.choropleth}>
      <SvgMap
        world={WORLD}
        fit="contain"
        ariaLabel="US population density by state"
        height={LEAFLET_MAP_HEIGHT_PX}
        background="var(--color-ds-surface-pearl)"
        zoomPosition="top-left"
        topRight={
          <MapPanel className="min-w-40">
            <p className="font-semibold">US Population Density</p>
            {active ? (
              <p>
                <b>{active.name}</b>
                <br />
                {active.density} people / mi<sup>2</sup>
              </p>
            ) : (
              <p className="text-ds-ink-muted-80">Hover over a state</p>
            )}
          </MapPanel>
        }
        bottomRight={
          <MapPanel className="flex flex-col gap-0 py-1 text-[11px] leading-4">
            {DENSITY_BREAKS.map((limit, index) => (
              <span key={limit} className="flex items-center gap-2">
                <i className="inline-block size-2.5 rounded-sm" style={{ background: densityColor(limit + 1) }} />
                {legendLabel(limit, index)}
              </span>
            ))}
          </MapPanel>
        }
      >
        {US_STATE_TILES.map((tile) => {
          const { x, y } = tileOrigin(tile);
          const isActive = active?.code === tile.code;
          return (
            <g
              key={tile.code}
              tabIndex={0}
              role="img"
              aria-label={`${tile.name}: ${tile.density} people per square mile`}
              onPointerEnter={() => setActive(tile)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(tile)}
              onBlur={() => setActive(null)}
              data-break={densityBreak(tile.density)}
              className="focus:outline-none"
            >
              <rect
                x={x}
                y={y}
                width={TILE_SIZE - TILE_GAP}
                height={TILE_SIZE - TILE_GAP}
                rx={6}
                strokeWidth={isActive ? 3 : 1}
                className={isActive ? "stroke-ds-ink" : "stroke-ds-hairline"}
                style={{ fill: densityColor(tile.density) }}
              />
              <text
                x={x + (TILE_SIZE - TILE_GAP) / 2}
                y={y + (TILE_SIZE - TILE_GAP) / 2 + LABEL_FONT_SIZE / 3}
                textAnchor="middle"
                fontSize={LABEL_FONT_SIZE}
                className={densityBreak(tile.density) >= 100 ? "pointer-events-none fill-ds-canvas font-semibold" : "pointer-events-none fill-ds-ink font-semibold"}
              >
                {tile.code}
              </text>
            </g>
          );
        })}
      </SvgMap>
    </LeafletCard>
  );
}
