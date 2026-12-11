import { timelineCharts } from "@/data/charts-apex/timeline";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = timelineCharts.map(chartItem);

/** Paces: charts-apex-timeline. */
export default function TimelineScreen() {
  return <ChartGrid items={ITEMS} />;
}
