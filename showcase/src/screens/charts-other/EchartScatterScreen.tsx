import { echartScatterCharts } from "@/data/charts-other/echartScatter";
import { ChartPage } from "./parts/ChartPage";

export default function EchartScatterScreen() {
  return <ChartPage definitions={echartScatterCharts} />;
}
