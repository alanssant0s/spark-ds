import { radialbarCharts } from "@/data/charts-apex/radialbar";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = radialbarCharts.map(chartItem);

/** Spark: charts-apex-radialbar. */
export default function RadialbarScreen() {
  return <ChartGrid items={ITEMS} />;
}
