import { polarAreaCharts } from "@/data/charts-apex/polar-area";
import { ChartGrid, chartItem } from "./parts/ChartGrid";

const ITEMS = polarAreaCharts.map(chartItem);

/** Paces: charts-apex-polar-area. */
export default function PolarAreaScreen() {
  return <ChartGrid items={ITEMS} />;
}
