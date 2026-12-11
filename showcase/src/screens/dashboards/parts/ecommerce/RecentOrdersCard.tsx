import { Badge, Card, Pagination, Table, type BadgeTone, type TableColumn } from "@ds";
import {
  RECENT_ORDERS,
  RECENT_ORDERS_PAGE_SIZE,
  type OrderRow,
  type OrderStatus,
} from "@/data/dashboards/ecommerce";
import { useClientPagination } from "@/lib/useClientPagination";
import { ExportImportActions } from "../ExportImportActions";

const ORDER_TONE: Record<OrderStatus, BadgeTone> = {
  Completed: "success",
  Pending: "warning",
  Cancelled: "danger",
  Failed: "danger",
};

const COLUMNS: TableColumn<OrderRow>[] = [
  { key: "id", header: "#ID", sortable: true, sortValue: (row) => row.id, render: (row) => row.id },
  {
    key: "customer",
    header: "Customer",
    sortable: true,
    sortValue: (row) => row.customer,
    render: (row) => (
      <>
        <h5 className="font-ds-secondary font-medium text-ds-ink">{row.customer}</h5>
        <span className="text-xs text-ds-ink-muted-48">{row.email}</span>
      </>
    ),
  },
  { key: "date", header: "Date", sortable: true, sortValue: (row) => row.date, render: (row) => row.date },
  { key: "amount", header: "Amount", sortable: true, sortValue: (row) => row.amount, render: (row) => row.amount },
  { key: "payment", header: "Payment", sortable: true, sortValue: (row) => row.payment, render: (row) => row.payment },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <Badge tone={ORDER_TONE[row.status]}>{row.status}</Badge>,
  },
];

/** Tabela "Recent Orders" ordenável e paginada. */
export function RecentOrdersCard() {
  const pagination = useClientPagination(RECENT_ORDERS, RECENT_ORDERS_PAGE_SIZE);
  return (
    <Card
      className="h-full"
      title={
        <>
          Recent Orders <span className="text-ds-caption font-normal text-ds-ink-muted-48">(186.25k Transactions)</span>
        </>
      }
      actions={<ExportImportActions />}
      flush
    >
      <Table
        appearance="flush"
        density="compact"
        wrap={false}
        className="rounded-none! border-0! shadow-none!"
        columns={COLUMNS}
        rows={pagination.pageRows}
        rowKey={(row) => row.id}
        footerLabel={false}
        footer={
          <Pagination
            variant="pager"
            page={pagination.page}
            totalPages={pagination.totalPages}
            summary={pagination.summary.replace("records", "orders")}
            onPageChange={pagination.setPage}
          />
        }
      />
    </Card>
  );
}
