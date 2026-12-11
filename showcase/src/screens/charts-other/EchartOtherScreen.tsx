import { echartOtherCharts } from "@/data/charts-other/echartOther";
import { ChartPage } from "./parts/ChartPage";

export default function EchartOtherScreen() {
  return <ChartPage definitions={echartOtherCharts} />;
}
