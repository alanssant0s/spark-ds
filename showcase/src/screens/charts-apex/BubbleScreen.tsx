import { bubbleCharts } from "@/data/charts-apex/bubble";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = bubbleCharts.map(chartItem);

/** Spark: charts-apex-bubble. */
export default function BubbleScreen() {
  return <ChartGrid items={ITEMS} />;
}
