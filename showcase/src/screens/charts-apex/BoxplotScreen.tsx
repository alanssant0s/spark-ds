import { boxplotCharts } from "@/data/charts-apex/boxplot";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = boxplotCharts.map(chartItem);

/** Spark: charts-apex-boxplot. */
export default function BoxplotScreen() {
  return <ChartGrid items={ITEMS} />;
}
