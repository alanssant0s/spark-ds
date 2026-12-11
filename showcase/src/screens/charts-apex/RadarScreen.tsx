import { radarCharts } from "@/data/charts-apex/radar";
import { ChartGrid, chartItem, pickSpec, type GridEntry } from "./parts/ChartGrid";
import { RadarUpdateContent } from "./parts/RadarUpdateContent";

const MULTIPLE = pickSpec(radarCharts, "radar-multiple-series");

const ITEMS: GridEntry[] = [
  chartItem(pickSpec(radarCharts, "basic-radar")),
  chartItem(pickSpec(radarCharts, "radar-polygon")),
  { id: MULTIPLE.id, title: MULTIPLE.title, content: <RadarUpdateContent spec={MULTIPLE} /> },
];

/** Paces: charts-apex-radar. */
export default function RadarScreen() {
  return <ChartGrid items={ITEMS} />;
}
