import { barCharts } from "@/data/charts-apex/bar";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = barCharts.map(chartItem);

/** Spark: charts-apex-bar. */
export default function BarScreen() {
  return <ChartGrid items={ITEMS} />;
}
