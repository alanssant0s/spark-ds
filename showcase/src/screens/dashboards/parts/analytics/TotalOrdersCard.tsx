import { Card } from "@ds";
import { ORDERS_SERIES } from "@/data/dashboards/analytics";
import { TOTAL_ORDERS_HEIGHT, buildTotalOrders } from "../../charts/analyticsCharts";
import { MetricHeader } from "../MetricHeader";
import { SparkChart } from "../SparkChart";

export function TotalOrdersCard() {
  return (
    <Card className="h-full">
      <MetricHeader
        label="Total Orders"
        icon="tabler:basket"
        tone="success"
        value="$659.80k"
        delta={{ direction: "down", value: "3.21%" }}
      />
      <SparkChart type="bar" series={ORDERS_SERIES} height={TOTAL_ORDERS_HEIGHT} build={buildTotalOrders} />
    </Card>
  );
}
