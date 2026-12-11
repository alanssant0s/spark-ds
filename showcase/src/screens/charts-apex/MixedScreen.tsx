import { mixedCharts } from "@/data/charts-apex/mixed";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = mixedCharts.map(chartItem);

/** Paces: charts-apex-mixed. */
export default function MixedScreen() {
  return <ChartGrid items={ITEMS} />;
}
