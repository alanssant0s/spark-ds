import { chartjsBarCharts } from "@/data/charts-other/chartjsBar";
import { ChartPage } from "./parts/ChartPage";

export default function ChartjsBarScreen() {
  return <ChartPage definitions={chartjsBarCharts} />;
}
