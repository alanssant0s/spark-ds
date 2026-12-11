import { Card } from "@ds";
import { WEEKLY_PERFORMANCE_RANGES } from "@/data/dashboards/ecommerce";
import { WEEKLY_CHART_HEIGHT, buildWeeklyPerformance } from "../../charts/ecommerceCharts";
import { CardMenu } from "../CardMenu";
import { PacesChart } from "../PacesChart";

const WEEKLY_SERIES = [{ data: WEEKLY_PERFORMANCE_RANGES }];

const MENU_ITEMS = [
  { id: "refresh", label: "Refresh Data" },
  { id: "download", label: "Download Report" },
  { id: "share", label: "Share Insights" },
  { id: "archive", label: "Archive Widget", danger: true },
];

/** Intervalos semanais em barras "dumbbell". */
export function WeeklyPerformanceCard() {
  return (
    <Card className="h-full" title="Weekly Performance Insights" actions={<CardMenu items={MENU_ITEMS} />}>
      <PacesChart type="rangeBar" series={WEEKLY_SERIES} height={WEEKLY_CHART_HEIGHT} build={buildWeeklyPerformance} />
    </Card>
  );
}
