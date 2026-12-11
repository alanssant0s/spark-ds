import { slopeCharts } from "@/data/charts-apex/slope";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = slopeCharts.map(chartItem);

/** Spark: charts-apex-slope. */
export default function SlopeScreen() {
  return <ChartGrid items={ITEMS} />;
}
