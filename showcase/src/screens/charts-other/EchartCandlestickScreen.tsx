import { echartCandlestickCharts } from "@/data/charts-other/echartCandlestick";
import { ChartPage } from "./parts/ChartPage";

export default function EchartCandlestickScreen() {
  return <ChartPage definitions={echartCandlestickCharts} layout="single" />;
}
