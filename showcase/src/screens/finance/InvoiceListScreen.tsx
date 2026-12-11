import type { TableColumn } from "@ds";
import { Text } from "@ds";
import { Icon } from "@/components/Icon";
import { INVOICE_ROWS, INVOICE_STATUSES, type InvoiceListRow } from "@/data/finance/invoices";
import { STRONG_INK_CLASS, StrongText } from "./parts/cells";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { formatDateRange, formatMoney } from "./parts/format";
import { goToScreen } from "./parts/navigation";
import { PersonAvatar } from "./parts/PersonAvatar";
import { TONE_TEXT, ToneBadge } from "./parts/ToneBadge";
import { INVOICE_STATUS_TONE } from "./parts/tones";
import { useRecords } from "./parts/useRecords";

const INVOICE_DETAILS = "apps-invoice-details";
const INVOICE_CREATE = "apps-invoice-create";

const invoiceKey = (row: InvoiceListRow) => row.id;

const columns: TableColumn<InvoiceListRow>[] = [
  {
    key: "id",
    header: "ID",
    render: (row) => (
      <span className="inline-flex items-center gap-1.5">
        <Icon name="tabler:invoice" className={`size-4 ${TONE_TEXT[INVOICE_STATUS_TONE[row.status]]}`} />
        <StrongText family="secondary">{row.id}</StrongText>
      </span>
    ),
  },
  { key: "dates", header: "Create & End Date", render: (row) => <>{formatDateRange(row.issuedOn, row.dueOn)}</> },
  {
    key: "client",
    header: "Clients Name",
    sortable: true,
    sortValue: (row) => row.client.name,
    render: (row) => (
      <span className="inline-flex items-center gap-2.5">
        <PersonAvatar name={row.client.name} size="sm" />
        <span>
          <span className={`block font-ds-secondary font-medium ${STRONG_INK_CLASS}`}>{row.client.name}</span>
          <Text variant="fine-print" tone="muted-48" as="span" className="block leading-normal">
            {row.client.email}
          </Text>
        </span>
      </span>
    ),
  },
  { key: "purchase", header: "Purchase", sortable: true, sortValue: (row) => row.purchase, render: (row) => row.purchase },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    sortValue: (row) => row.amount,
    render: (row) => <>{`${formatMoney(row.amount)} USD`}</>,
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <ToneBadge tone={INVOICE_STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  },
];

const filters: ListFilter<InvoiceListRow>[] = [
  {
    id: "status",
    label: "Status",
    options: INVOICE_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
  },
];

const searchText = (row: InvoiceListRow) => `${row.id} ${row.client.name} ${row.client.email} ${row.purchase}`;

export default function InvoiceListScreen() {
  const records = useRecords(INVOICE_ROWS, invoiceKey);

  return (
    <FinanceListCard
      rows={records.rows}
      rowKey={invoiceKey}
      rowLabel={invoiceKey}
      columns={columns}
      searchPlaceholder="Search invoices..."
      searchText={searchText}
      noun="invoices"
      filters={filters}
      shrinkActions={false}
      addAction={{ label: "New invoice", tone: "secondary", shape: "round", onClick: () => goToScreen(INVOICE_CREATE) }}
      onViewRow={() => goToScreen(INVOICE_DETAILS)}
      onEditRow={() => goToScreen(INVOICE_CREATE)}
      onDeleteRows={records.removeKeys}
    />
  );
}
