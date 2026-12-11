import { pieCharts } from "@/data/charts-apex/pie";
import { ChartGrid, chartItem, pickSpec, type GridEntry } from "./parts/ChartGrid";
import { DonutUpdateContent } from "./parts/DonutUpdateContent";

const UPDATE = pickSpec(pieCharts, "update-donut");

const ITEMS: GridEntry[] = [
  ...pieCharts.filter((spec) => spec.id !== UPDATE.id).map(chartItem),
  { id: UPDATE.id, title: UPDATE.title, content: <DonutUpdateContent spec={UPDATE} /> },
];

/** Spark: charts-apex-pie. */
export default function PieScreen() {
  return <ChartGrid items={ITEMS} />;
}
