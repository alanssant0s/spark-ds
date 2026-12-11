import { echartBarCharts } from "@/data/charts-other/echartBar";
import { ChartCard } from "./parts/ChartCard";
import { ChartPage } from "./parts/ChartPage";
import { TimelineBarChart } from "./parts/TimelineBarChart";

export default function EchartBarScreen() {
  return (
    <ChartPage definitions={echartBarCharts}>
      <ChartCard title="Timeline Bar Chart" wide>
        <TimelineBarChart />
      </ChartCard>
    </ChartPage>
  );
}
