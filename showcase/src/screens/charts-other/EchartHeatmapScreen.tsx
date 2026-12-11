import { echartHeatmapCharts } from "@/data/charts-other/echartHeatmap";
import { ChartPage } from "./parts/ChartPage";

export default function EchartHeatmapScreen() {
  return <ChartPage definitions={echartHeatmapCharts} />;
}
