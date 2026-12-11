import { rangeCharts } from "@/data/charts-apex/range";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = rangeCharts.map(chartItem);

/** Spark: charts-apex-range. */
export default function RangeScreen() {
  return <ChartGrid items={ITEMS} />;
}
