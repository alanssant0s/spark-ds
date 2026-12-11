import { chartjsOtherCharts } from "@/data/charts-other/chartjsOther";
import { ChartPage } from "./parts/ChartPage";

export default function ChartjsOtherScreen() {
  return <ChartPage definitions={chartjsOtherCharts} />;
}
