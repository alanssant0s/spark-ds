import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { TOTAL_SALES_SERIES } from "@/data/dashboards/chartSeries";
import { STORE_DONUT_HEIGHT, buildStorePerformanceDonut } from "../../charts/ecommerceCharts";
import { PacesChart } from "../PacesChart";

/** Donut "Store Performance Analytics" com selo POOR SALES. */
export function StorePerformanceCard() {
  return (
    <Card
      className="h-full"
      title="Store Performance Analytics"
      actions={
        <Button variant="pearl" size="sm">
          <Icon name="tabler:refresh" /> Refresh
        </Button>
      }
    >
      <PacesChart type="donut" series={TOTAL_SALES_SERIES} height={STORE_DONUT_HEIGHT} build={buildStorePerformanceDonut} />
      <div className="mb-1.25 text-center">
        <span className="inline-flex items-center gap-1 rounded-full border border-ds-hairline p-1.25 px-2.5 font-ds-text text-xs font-bold text-ds-ink">
          <Icon name="tabler:star-filled" className="me-1 text-ds-danger" /> POOR SALES
        </span>
      </div>
    </Card>
  );
}
