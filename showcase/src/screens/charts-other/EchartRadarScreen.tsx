import { echartRadarCharts } from "@/data/charts-other/echartRadar";
import { ChartPage } from "./parts/ChartPage";

export default function EchartRadarScreen() {
  return <ChartPage definitions={echartRadarCharts} />;
}
