import { columnCharts } from "@/data/charts-apex/column";
import { ChartGrid, chartItem, type GridEntry } from "./parts/ChartGrid";
import { DynamicColumnCard } from "./parts/DynamicColumnCard";

const ITEMS: GridEntry[] = [
  ...columnCharts.map(chartItem),
  { id: "dynamic-loaded", card: <DynamicColumnCard /> },
];

/** Paces: charts-apex-column. */
export default function ColumnScreen() {
  return <ChartGrid items={ITEMS} />;
}
