import { funnelCharts } from "@/data/charts-apex/funnel";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = funnelCharts.map(chartItem);

/** Spark: charts-apex-funnel. */
export default function FunnelScreen() {
  return <ChartGrid items={ITEMS} />;
}
