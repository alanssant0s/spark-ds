import { echartAreaCharts } from "@/data/charts-other/echartArea";
import { ChartPage } from "./parts/ChartPage";

export default function EchartAreaScreen() {
  return <ChartPage definitions={echartAreaCharts} />;
}
