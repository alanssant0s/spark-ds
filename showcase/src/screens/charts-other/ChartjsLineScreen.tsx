import { chartjsLineCharts } from "@/data/charts-other/chartjsLine";
import { ChartPage } from "./parts/ChartPage";

export default function ChartjsLineScreen() {
  return <ChartPage definitions={chartjsLineCharts} />;
}
