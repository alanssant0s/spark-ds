import { treemapCharts } from "@/data/charts-apex/treemap";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = treemapCharts.map(chartItem);

/** Spark: charts-apex-treemap. */
export default function TreemapScreen() {
  return <ChartGrid items={ITEMS} />;
}
