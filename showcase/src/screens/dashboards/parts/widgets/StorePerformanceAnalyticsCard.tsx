import { Badge, Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { STORE_PAGES, STORE_SALES_SERIES } from "@/data/dashboards/widgetsCharts";
import { STORE_SALES_HEIGHT, buildStoreSalesDonut } from "../../charts/widgetsCharts";
import { COMPACT_CELL_CLASS, CompactTable } from "../CompactTable";
import { PacesChart } from "../PacesChart";

const HEADERS = ["Page", "Views", "B. Rate"];

/** "Store Performance Analytics": donut de canais, selo de status e páginas mais vistas. */
export function StorePerformanceAnalyticsCard() {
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
      <PacesChart type="donut" series={STORE_SALES_SERIES} height={STORE_SALES_HEIGHT} build={buildStoreSalesDonut} />
      <div className="text-center">
        <Badge tone="neutral">
          <Icon name="tabler:star-filled" className="me-1 text-ds-success" />
          GOOD SALES
        </Badge>
      </div>
      <div className="mt-3 overflow-x-auto">
        <CompactTable headers={HEADERS} nowrap={false}>
          {STORE_PAGES.map((page) => (
            <tr key={page.id}>
              <td className={COMPACT_CELL_CLASS}>{page.path}</td>
              <td className={COMPACT_CELL_CLASS}>{page.views}</td>
              <td className={COMPACT_CELL_CLASS}>{page.bounceRate}</td>
            </tr>
          ))}
        </CompactTable>
      </div>
    </Card>
  );
}
