import { heatmapCharts } from "@/data/charts-apex/heatmap";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = heatmapCharts.map(chartItem);

/** Spark: charts-apex-heatmap. */
export default function HeatmapScreen() {
  return <ChartGrid items={ITEMS} />;
}
