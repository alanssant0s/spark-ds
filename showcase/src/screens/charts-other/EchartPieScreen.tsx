import { echartPieCharts } from "@/data/charts-other/echartPie";
import { ChartPage } from "./parts/ChartPage";

export default function EchartPieScreen() {
  return <ChartPage definitions={echartPieCharts} layout="two-columns" />;
}
