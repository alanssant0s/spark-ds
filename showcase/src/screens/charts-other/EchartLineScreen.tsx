import { echartLineCharts } from "@/data/charts-other/echartLine";
import { ChartPage } from "./parts/ChartPage";

export default function EchartLineScreen() {
  return <ChartPage definitions={echartLineCharts} />;
}
