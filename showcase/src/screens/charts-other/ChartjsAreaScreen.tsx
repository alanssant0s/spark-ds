import { chartjsAreaCharts } from "@/data/charts-other/chartjsArea";
import { ChartPage } from "./parts/ChartPage";

export default function ChartjsAreaScreen() {
  return <ChartPage definitions={chartjsAreaCharts} />;
}
