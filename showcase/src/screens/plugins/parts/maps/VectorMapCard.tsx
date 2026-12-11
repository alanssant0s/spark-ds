import { useMemo, useState } from "react";
import { Card } from "@ds";
import { VECTOR_MAP_HEIGHT_PX, type VectorMapSpec } from "@/data/plugins/vectorMaps";
import { fitProjection, projectRing } from "./geo";
import { MapPanel } from "./MapControls";
import type { MapMarkerSpec } from "./MapMarker";
import { SvgMap } from "./SvgMap";

const ROUTE_DASH = "6 6";
const MARKER_RING = { radius: 5, stroke: 2 } as const;

/** Cartão de mapa vetorial: regiões com hover, cidades com popup e rotas opcionais. */
export function VectorMapCard({ spec }: { spec: VectorMapSpec }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const projection = useMemo(
    () => fitProjection(spec.bounds, { correctAspect: spec.correctAspect }),
    [spec.bounds, spec.correctAspect],
  );
  const paths = useMemo(
    () => spec.regions.map((region) => ({ region, d: projectRing(projection, region.ring) })),
    [spec.regions, projection],
  );
  const markers: MapMarkerSpec[] = spec.markers.map((city) => ({
    id: city.id,
    point: projection.project(city.position),
    label: city.name,
    popup: { body: city.name },
    tone: "primary",
  }));
  const pointOf = (id: string) => projection.project(spec.markers.find((city) => city.id === id)?.position ?? [0, 0]);

  return (
    <Card title={spec.title} description={spec.description || undefined}>
      <SvgMap
        world={projection.world}
        ariaLabel={`${spec.title}: ${spec.id}`}
        height={VECTOR_MAP_HEIGHT_PX}
        background="var(--color-ds-canvas)"
        fit="contain"
        markers={markers}
        bottomLeft={hovered ? <MapPanel>{hovered}</MapPanel> : null}
      >
        {paths.map(({ region, d }) => (
          <path
            key={region.id}
            d={d}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            tabIndex={0}
            aria-label={region.name}
            onPointerEnter={() => setHovered(region.name)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(region.name)}
            onBlur={() => setHovered(null)}
            className="fill-ds-surface-pearl stroke-ds-hairline transition-colors hover:fill-ds-primary-soft focus:fill-ds-primary-soft focus:outline-none"
            strokeWidth={1}
          >
            <title>{region.name}</title>
          </path>
        ))}
        {(spec.routes ?? []).map(([from, to]) => {
          const a = pointOf(from);
          const b = pointOf(to);
          return (
            <path
              key={`${from}-${to}`}
              d={`M${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - Math.abs(a.x - b.x) / 6} ${b.x} ${b.y}`}
              fill="none"
              strokeDasharray={ROUTE_DASH}
              vectorEffect="non-scaling-stroke"
              strokeWidth={MARKER_RING.stroke}
              className="stroke-ds-primary"
            />
          );
        })}
      </SvgMap>
    </Card>
  );
}
