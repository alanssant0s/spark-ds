import { useMemo } from "react";
import type { ApexOptions } from "apexcharts";
import { ApexChart } from "@/components/charts/ApexChart";
import { useDocumentPalette } from "@/components/charts/useDocumentPalette";
import { chartRoles, withAlpha, type ChartRoles } from "@/data/charts-other/chartRoles";
import { NO_ANIMATION } from "@/data/charts-other/shared";
import type { NestedDonutDefinition, NestedRing } from "@/data/charts-other/nestedDonut";

const HOLE_SIZE_PERCENT = 55;
const RING_GAP_RATIO = 0.04;
const INNERMOST_HOLE_PERCENT = 0;
const PERCENT = 100;
const SLICE_GAP = 3;

type RingGeometry = {
  /** Diâmetro do gráfico, em % da altura do cartão. */
  diameterPercent: number;
  /** Tamanho do furo da rosca (`donut.size`), em % do raio. */
  holePercent: number;
};

/** Distribui os anéis do mais externo ao mais interno, deixando o miolo vazio para o anel seguinte. */
function ringGeometries(rings: readonly NestedRing[]): RingGeometry[] {
  const geometries: RingGeometry[] = [];
  let diameter = PERCENT;
  rings.forEach((ring, index) => {
    const isLast = index === rings.length - 1;
    const hole = ring.solid || isLast ? INNERMOST_HOLE_PERCENT : HOLE_SIZE_PERCENT;
    geometries.push({ diameterPercent: diameter, holePercent: hole });
    diameter = Math.round(((diameter * hole) / PERCENT) * (1 - RING_GAP_RATIO));
  });
  return geometries;
}

function ringOptions(ring: NestedRing, geometry: RingGeometry, roles: ChartRoles): ApexOptions {
  const opacity = ring.opacity ?? 1;
  return {
    chart: { ...NO_ANIMATION, sparkline: { enabled: true } },
    labels: ring.slices.map((slice) => slice.name),
    colors: ring.slices.map((slice) => (opacity === 1 ? roles[slice.role] : withAlpha(roles[slice.role], opacity))),
    stroke: { width: SLICE_GAP, colors: ["transparent"] },
    dataLabels: { enabled: false },
    legend: { show: false },
    plotOptions: { pie: { donut: { size: `${geometry.holePercent}%`, labels: { show: false } } } },
    tooltip: { fillSeriesColor: false, y: { formatter: (value: number) => `${ring.name}: ${value}` } },
  };
}

/** Legenda única: nomes únicos entre todos os anéis, com a cor do primeiro anel em que aparecem. */
function legendEntries(rings: readonly NestedRing[], roles: ChartRoles): Array<{ name: string; color: string }> {
  const seen = new Map<string, string>();
  rings.forEach((ring) => {
    ring.slices.forEach((slice) => {
      if (!seen.has(slice.name)) seen.set(slice.name, roles[slice.role]);
    });
  });
  return [...seen.entries()].map(([name, color]) => ({ name, color }));
}

/** Rosca de vários anéis concêntricos: um gráfico Apex por anel, empilhados e centralizados. */
export function NestedDonutChart({ definition }: { definition: NestedDonutDefinition }) {
  const palette = useDocumentPalette();
  const roles = useMemo(() => chartRoles(palette), [palette]);
  const geometries = useMemo(() => ringGeometries(definition.rings), [definition.rings]);
  const legend = useMemo(() => legendEntries(definition.rings, roles), [definition.rings, roles]);
  const legendNode = (
    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 py-2 font-ds-text text-ds-caption text-ds-ink-muted-48">
      {legend.map((entry) => (
        <li key={entry.name} className="flex items-center gap-1.5">
          <span aria-hidden className="inline-block size-2 rounded-full" style={{ backgroundColor: entry.color }} />
          {entry.name}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      {definition.legendPosition === "top" ? legendNode : null}
      <div className="relative mx-auto max-w-full" style={{ height: definition.height, width: definition.height }}>
        {definition.rings.map((ring, index) => {
          const geometry = geometries[index];
          const size = `${geometry.diameterPercent}%`;
          // Apex não resolve altura em %: calcula o diâmetro em pixels a partir da altura do gráfico.
          const ringHeight = Math.round((definition.height * geometry.diameterPercent) / PERCENT);
          return (
            <div
              key={ring.name}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: size, height: size }}
            >
              <ApexChart
                type={ring.solid ? "pie" : "donut"}
                series={ring.slices.map((slice) => slice.value)}
                height={ringHeight}
                buildOptions={(palette) => ringOptions(ring, geometry, chartRoles(palette))}
              />
            </div>
          );
        })}
      </div>
      {definition.legendPosition === "bottom" ? legendNode : null}
    </div>
  );
}
