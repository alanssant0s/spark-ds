import { useId } from "react";
import type { CityScene as CitySceneData } from "@/data/plugins/mapScenes";
import { CITY_WORLD } from "@/data/plugins/mapScenes";
import { MAP_PALETTES, type MapTheme } from "./mapPalettes";

const BLOCK_GAP = 14;
const BLOCK_RADIUS = 4;
const AVENUE_WIDTH = 16;
const AVENUE_CASING_EXTRA = 4;
/** Margem extra do preenchimento de quarteirões para cobrir a rotação da grade. */
const PATTERN_OVERSCAN = CITY_WORLD.width;

type CitySceneProps = { scene: CitySceneData; theme: MapTheme };

/** Cena de cidade estilizada: grade de quarteirões, parques, água e avenidas. */
export function CityScene({ scene, theme }: CitySceneProps) {
  const palette = MAP_PALETTES[theme];
  const patternId = `city-blocks-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { width, height } = CITY_WORLD;

  return (
    <g>
      <defs>
        <pattern
          id={patternId}
          width={scene.gridStep}
          height={scene.gridStep}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${scene.gridAngle} ${width / 2} ${height / 2})`}
        >
          <rect
            x={BLOCK_GAP / 2}
            y={BLOCK_GAP / 2}
            width={scene.gridStep - BLOCK_GAP}
            height={scene.gridStep - BLOCK_GAP}
            rx={BLOCK_RADIUS}
            style={{ fill: palette.block }}
          />
        </pattern>
      </defs>
      <rect x={-PATTERN_OVERSCAN} y={-PATTERN_OVERSCAN} width={width + PATTERN_OVERSCAN * 2} height={height + PATTERN_OVERSCAN * 2} style={{ fill: palette.land }} />
      <rect x={-PATTERN_OVERSCAN} y={-PATTERN_OVERSCAN} width={width + PATTERN_OVERSCAN * 2} height={height + PATTERN_OVERSCAN * 2} fill={`url(#${patternId})`} />
      {scene.avenues.map((d) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} strokeWidth={AVENUE_WIDTH + AVENUE_CASING_EXTRA} style={{ stroke: palette.avenueCasing }} />
          <path d={d} strokeWidth={AVENUE_WIDTH} style={{ stroke: palette.avenue }} />
        </g>
      ))}
      {scene.parks.map((d) => (
        <path key={d} d={d} strokeLinejoin="round" strokeWidth={6} style={{ fill: palette.park, stroke: palette.park }} />
      ))}
      {scene.waterAreas.map((d) => (
        <path key={d} d={d} fillRule="evenodd" style={{ fill: palette.water }} />
      ))}
      {scene.rivers.map((river) => (
        <path key={river.d} d={river.d} fill="none" strokeLinecap="round" strokeWidth={river.width} style={{ stroke: palette.water }} />
      ))}
    </g>
  );
}
