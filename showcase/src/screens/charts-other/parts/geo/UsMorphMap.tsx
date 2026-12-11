import { useMemo, useState } from "react";
import { Button } from "@ds";
import { ApexChart } from "@/components/charts/ApexChart";
import { useDocumentPalette } from "@/components/charts/useDocumentPalette";
import { chartRoles, sampleRamp, withAlpha } from "@/data/charts-other/chartRoles";
import { POPULATION_MAX, POPULATION_MIN, US_STATES, type UsState } from "@/data/charts-other/echartGeoMap";
import { bottomUp, NO_ANIMATION } from "@/data/charts-other/shared";
import { UsTileMap } from "./UsTileMap";

type MorphView = "map" | "bar";

const BAR_HEIGHT = 520;
const LEGEND_STEPS = 11;
const BAR_FONT_SIZE = "9px";
const POPULATION_FILL = 0.85;
const THOUSAND_SEPARATOR_LOCALE = "en-US";

const SORTED_STATES: UsState[] = [...US_STATES].sort((a, b) => a.population - b.population);

/** "Morphing between Map and Bar Chart": o auto-alternar do original vira botões Map / Bar. */
export function UsMorphMap() {
  const [view, setView] = useState<MorphView>("map");
  const palette = useDocumentPalette();
  const roles = useMemo(() => chartRoles(palette), [palette]);
  const rampStops = useMemo(() => [roles.primary, roles.delta, roles.gamma, roles.beta], [roles]);
  const colorFor = (population: number) =>
    sampleRamp(rampStops, (population - POPULATION_MIN) / (POPULATION_MAX - POPULATION_MIN));
  const gradient = `linear-gradient(to right, ${Array.from({ length: LEGEND_STEPS }, (_, index) =>
    sampleRamp(rampStops, index / (LEGEND_STEPS - 1)),
  ).join(", ")})`;

  return (
    <div>
      <div role="group" aria-label="View" className="mb-3 flex justify-center gap-1.5">
        {(["map", "bar"] as const).map((option) => (
          <Button
            key={option}
            size="sm"
            variant={option === view ? "primary" : "pearl"}
            aria-pressed={option === view}
            onClick={() => setView(option)}
          >
            {option === "map" ? "Map" : "Bar"}
          </Button>
        ))}
      </div>
      {view === "map" ? (
        <>
          <UsTileMap
            states={US_STATES}
            fillFor={(state) => colorFor(state.population)}
            tooltipContent={(state) => (
              <>
                <strong>{state.name}</strong>
                <br />
                Population: {state.population.toLocaleString(THOUSAND_SEPARATOR_LOCALE)}
              </>
            )}
          />
          <div className="mx-auto mt-2 flex max-w-xs items-center gap-2 font-ds-text text-ds-caption text-ds-ink-muted-48">
            <span>Low</span>
            <span aria-hidden className="h-2 flex-1 rounded-full" style={{ backgroundImage: gradient }} />
            <span>High</span>
          </div>
        </>
      ) : (
        <ApexChart
          type="bar"
          height={BAR_HEIGHT}
          series={[{ name: "Population", data: bottomUp(SORTED_STATES).map((state) => state.population) }]}
          buildOptions={() => ({
            chart: NO_ANIMATION,
            colors: [withAlpha(roles.primary, POPULATION_FILL)],
            plotOptions: { bar: { horizontal: true, barHeight: "75%" } },
            legend: { show: false },
            stroke: { width: 0 },
            xaxis: {
              categories: bottomUp(SORTED_STATES).map((state) => state.name),
              labels: { style: { colors: roles.text } },
              axisTicks: { show: false },
            },
            yaxis: { labels: { style: { colors: roles.text, fontSize: BAR_FONT_SIZE } } },
            tooltip: { y: { formatter: (value: number) => value.toLocaleString(THOUSAND_SEPARATOR_LOCALE) } },
          })}
        />
      )}
    </div>
  );
}
