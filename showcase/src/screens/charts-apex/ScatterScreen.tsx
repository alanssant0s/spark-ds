import { scatterCharts } from "@/data/charts-apex/scatter";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = scatterCharts.map(chartItem);

/** Paces: charts-apex-scatter. */
export default function ScatterScreen() {
  return <ChartGrid items={ITEMS} />;
}
