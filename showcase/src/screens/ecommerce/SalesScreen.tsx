import { TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { SALES_REPORT, type SalesReportRow } from "@/data/ecommerce/reports";
import { formatUsdPlain } from "./lib/format";
import { ListCard } from "./parts/ListCard";
import { SalesMixChart } from "./parts/SalesMixChart";
import { ToneButton } from "./parts/ToneButton";

const money = (value: number) => formatUsdPlain(value);

const columns: TableColumn<SalesReportRow>[] = [
  { key: "date", header: "Date", sortable: true, sortValue: (row) => row.id, render: (row) => row.date },
  { key: "orders", header: "Order", sortable: true, sortValue: (row) => row.orders, render: (row) => row.orders },
  { key: "refunds", header: "Refunds", sortable: true, sortValue: (row) => row.refunds, render: (row) => row.refunds },
  { key: "avg", header: "Avr. Revenue per Order", sortable: true, sortValue: (row) => row.avgRevenue, render: (row) => money(row.avgRevenue) },
  { key: "tax", header: "Tax", sortable: true, sortValue: (row) => row.tax, render: (row) => money(row.tax) },
  { key: "revenue", header: "Revenue", sortable: true, sortValue: (row) => row.revenue, render: (row) => money(row.revenue) },
  { key: "balance", header: "Balance", sortable: true, sortValue: (row) => row.balance, render: (row) => money(row.balance) },
];

export default function SalesScreen() {
  return (
    <ListCard
      header={
        <div className="flex flex-col gap-5 px-5 pb-5 pt-4">
          <h2 className="font-ds-secondary text-ds-body font-semibold text-ds-ink">Products - 2025</h2>
          <SalesMixChart />
        </div>
      }
      columns={columns}
      rows={SALES_REPORT}
      rowKey={(row) => row.id}
      noun="entries"
      showPageSize={false}
      pageSize={8}
      searchPlaceholder="Search reports..."
      searchText={(row) => row.date}
      filtersEnd={<TextField type="date" size="sm" className="w-44" aria-label="Date" leading={<Icon name="tabler:calendar" className="size-4" />} />}
      toolbarEnd={
        <ToneButton tone="secondary" icon="tabler:download">
          Export Report
        </ToneButton>
      }
    />
  );
}
