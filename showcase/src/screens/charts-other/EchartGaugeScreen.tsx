import { echartGaugeCharts } from "@/data/charts-other/echartGauge";
import { ChartPage } from "./parts/ChartPage";

export default function EchartGaugeScreen() {
  return <ChartPage definitions={echartGaugeCharts} />;
}
