import { useMemo, useState } from "react";
import { Avatar, Badge, Card, IconButton, Pagination, Select, Table, TextField, type BadgeTone, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import {
  BUSINESS_PARTIES,
  DEFAULT_TRANSACTION_PAGE_SIZE,
  TRANSACTIONS,
  TRANSACTION_PAGE_SIZES,
  TRANSACTION_STATUS_OPTIONS,
  type PaymentBrand,
  type TransactionRow,
  type TransactionStatus,
} from "@/data/dashboards/finance";
import { useClientPagination } from "@/lib/useClientPagination";
import { InitialBadge } from "../InitialBadge";

const ALL_STATUSES = "all";
const NOWRAP = "whitespace-nowrap";

const STATUS_TONE: Record<TransactionStatus, BadgeTone> = {
  Success: "success",
  Pending: "warning",
  Processing: "warning",
  Failed: "danger",
};

const PAYMENT_ICON: Record<PaymentBrand, string> = {
  visa: "tabler:brand-visa",
  mastercard: "tabler:brand-mastercard",
  paypal: "tabler:brand-paypal",
  stripe: "tabler:brand-stripe",
  unionpay: "tabler:credit-card",
};

const STATUS_FILTER_OPTIONS = [
  { value: ALL_STATUSES, label: "All Status" },
  ...TRANSACTION_STATUS_OPTIONS.map((status) => ({ value: status, label: status })),
];
const PAGE_SIZE_OPTIONS = TRANSACTION_PAGE_SIZES.map((size) => ({ value: String(size), label: String(size) }));

const COLUMNS: TableColumn<TransactionRow>[] = [
  { key: "id", header: "ID", sortable: true, sortValue: (row) => row.id, className: NOWRAP, render: (row) => row.id },
  {
    key: "party",
    header: "Name / Business",
    sortable: true,
    sortValue: (row) => row.party,
    className: NOWRAP,
    render: (row) => (
      <span className="inline-flex items-center gap-2.5">
        {BUSINESS_PARTIES.has(row.party) ? (
          <InitialBadge text={row.party} tone="secondary" />
        ) : (
          <Avatar name={row.party} size="sm" className="shrink-0" />
        )}
        {row.party}
      </span>
    ),
  },
  { key: "description", header: "Description", className: NOWRAP, render: (row) => row.description },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    sortValue: (row) => row.amount,
    className: NOWRAP,
    render: (row) => <span className={row.direction === "credit" ? "text-ds-success" : "text-ds-danger"}>{row.amount}</span>,
  },
  {
    key: "timestamp",
    header: "Timestamp",
    sortable: true,
    sortValue: (row) => `${row.date} ${row.time}`,
    className: NOWRAP,
    render: (row) => (
      <>
        {row.date} <span className="text-ds-fine-print text-ds-ink-muted-48">{row.time}</span>
      </>
    ),
  },
  { key: "type", header: "Type", className: NOWRAP, render: (row) => (row.direction === "credit" ? "Credit" : "Debit") },
  {
    key: "payment",
    header: "Payment Method",
    className: NOWRAP,
    render: (row) => (
      <span className="inline-flex items-center gap-2">
        <Icon name={PAYMENT_ICON[row.payment]} className="text-xl text-ds-primary" />
        {row.paymentLabel}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    className: NOWRAP,
    render: (row) => <Badge tone={STATUS_TONE[row.status]}>{row.status}</Badge>,
  },
  {
    key: "view",
    header: "",
    render: (row) => (
      <IconButton label={`View ${row.id}`} size="sm">
        <Icon name="tabler:eye" />
      </IconButton>
    ),
  },
];

/** "Recent Transactions": filtro por status, busca, linhas por página e paginação. */
export function TransactionsCard() {
  const [status, setStatus] = useState(ALL_STATUSES);
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(DEFAULT_TRANSACTION_PAGE_SIZE);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return TRANSACTIONS.filter(
      (row) =>
        (status === ALL_STATUSES || row.status === status) &&
        (!needle || `${row.id} ${row.party} ${row.description}`.toLowerCase().includes(needle)),
    );
  }, [status, query]);
  const pagination = useClientPagination(filtered, pageSize);

  return (
    <Card
      flush
      title={
        <>
          Recent Transactions <span className="text-ds-caption font-normal text-ds-ink-muted-48">(95.6k+ Transactions)</span>
        </>
      }
      actions={
        <>
          <span className="font-ds-text text-ds-caption font-semibold text-ds-ink">Filter By:</span>
          <Select
            size="sm"
            aria-label="Filter by status"
            options={STATUS_FILTER_OPTIONS}
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              pagination.setPage(1);
            }}
            className="w-36"
          />
          <TextField
            size="sm"
            value={query}
            placeholder="Search transactions..."
            aria-label="Search transactions"
            leading={<Icon name="tabler:search" className="size-4" />}
            className="w-48"
            onChange={(event) => {
              setQuery(event.target.value);
              pagination.setPage(1);
            }}
          />
          <Select
            size="sm"
            aria-label="Rows per page"
            options={PAGE_SIZE_OPTIONS}
            value={String(pageSize)}
            onValueChange={(value) => {
              setPageSize(Number(value));
              pagination.setPage(1);
            }}
            className="w-20"
          />
        </>
      }
    >
      <Table
        appearance="flush"
        density="compact"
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
            summary={pagination.summary.replace("records", "transactions")}
            onPageChange={pagination.setPage}
          />
        }
      />
    </Card>
  );
}
