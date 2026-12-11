import { WORLD_REGIONS, WORLD_VIEW_BOX } from "@/data/charts-other/echartGeoMap";
import { MAP_HEIGHT_PX, MapFrame } from "./MapFrame";

/** "World Map": continentes estilizados em azul, realce amarelo e tooltip com o nome. */
export function WorldMap() {
  return (
    <MapFrame>
      {(tooltip) => (
        <svg viewBox={WORLD_VIEW_BOX} role="img" aria-label="World map" className="w-full" style={{ height: MAP_HEIGHT_PX }}>
          {WORLD_REGIONS.map((region) => (
            <path
              key={region.name}
              d={region.path}
              tabIndex={0}
              aria-label={region.name}
              className="cursor-pointer fill-ds-primary stroke-ds-hairline outline-none transition-colors hover:fill-ds-warning focus-visible:fill-ds-warning"
              strokeWidth={1}
              strokeLinejoin="round"
              onMouseMove={(event) => tooltip.show(event, region.name)}
              onMouseLeave={tooltip.hide}
            />
          ))}
        </svg>
      )}
    </MapFrame>
  );
}
