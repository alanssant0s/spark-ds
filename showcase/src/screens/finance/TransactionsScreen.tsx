import type { TableColumn } from "@ds";
import { TRANSACTION_KPIS } from "@/data/finance/kpis";
import { TRANSACTION_FORM } from "@/data/finance/forms";
import {
  TRANSACTION_ROWS,
  TRANSACTION_STATUSES,
  TRANSACTION_TYPES,
  type TransactionRow,
  type TransactionStatus,
  type TransactionType,
} from "@/data/finance/transactions";
import { DateTimeCell, StrongText } from "./parts/cells";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { dateSortValue, formatMoney } from "./parts/format";
import { nextSequentialId, toLocalIso } from "./parts/ids";
import { FinanceKpiCard, KpiGrid } from "./parts/KpiCards";
import { PaymentMethodCell, paymentLabel } from "./parts/PaymentBrandIcon";
import { paymentFromLabel } from "./parts/paymentFromLabel";
import { PersonCell } from "./parts/PersonAvatar";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { ToneBadge } from "./parts/ToneBadge";
import { TRANSACTION_STATUS_TONE, TRANSACTION_TYPE_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const transactionKey = (row: TransactionRow) => row.id;

/** Créditos em verde, débitos em vermelho; o sinal vem do `Intl`. */
function AmountCell({ amount }: { amount: number }) {
  return (
    <span className={amount < 0 ? "font-semibold text-ds-danger" : "font-semibold text-ds-success"}>
      {formatMoney(amount, { signed: true })}
    </span>
  );
}

const columns: TableColumn<TransactionRow>[] = [
  { key: "id", header: "ID", sortable: true, sortValue: (row) => row.id, render: (row) => <StrongText>{row.id}</StrongText> },
  { key: "description", header: "Description", render: (row) => row.description },
  {
    key: "type",
    header: "Type",
    sortable: true,
    sortValue: (row) => row.type,
    render: (row) => (
      <ToneBadge tone={TRANSACTION_TYPE_TONE[row.type]} variant="soft">
        {row.type}
      </ToneBadge>
    ),
  },
  { key: "payment", header: "Payment Method", render: (row) => <PaymentMethodCell payment={row.payment} /> },
  { key: "amount", header: "Amount", sortable: true, sortValue: (row) => row.amount, render: (row) => <AmountCell amount={row.amount} /> },
  {
    key: "balance",
    header: "Balance",
    sortable: true,
    sortValue: (row) => row.balance,
    render: (row) => <span className="font-semibold">{formatMoney(row.balance)}</span>,
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <ToneBadge tone={TRANSACTION_STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  },
  { key: "date", header: "Date", sortable: true, sortValue: (row) => dateSortValue(row.occurredAt), render: (row) => <DateTimeCell iso={row.occurredAt} /> },
  { key: "processedBy", header: "Processed By", sortable: true, sortValue: (row) => row.processedBy, render: (row) => <PersonCell name={row.processedBy} /> },
];

const filters: ListFilter<TransactionRow>[] = [
  {
    id: "type",
    label: "Type",
    options: TRANSACTION_TYPES.map((type) => ({ value: type, label: type })),
    matches: (row, value) => row.type === value,
    width: "w-38.25",
  },
  {
    id: "status",
    label: "Status",
    options: TRANSACTION_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-37",
  },
];

const searchText = (row: TransactionRow) => `${row.id} ${row.description} ${row.type} ${row.processedBy} ${paymentLabel(row.payment)}`;

export default function TransactionsScreen() {
  const records = useRecords(TRANSACTION_ROWS, transactionKey);
  const modal = useFormModal();

  const addTransaction = (values: FormValues) => {
    const type = (values.type as TransactionType) || "Credit";
    const magnitude = Math.abs(Number(values.amount) || 0);
    const amount = type === "Debit" ? -magnitude : magnitude;
    const lastBalance = records.rows[0]?.balance ?? 0;
    records.add({
      id: nextSequentialId("#TRX-", records.rows.map(transactionKey)),
      description: values.description ?? "",
      type,
      payment: paymentFromLabel(values.payment),
      amount,
      balance: lastBalance + amount,
      status: (values.status as TransactionStatus) || "Completed",
      occurredAt: values.occurredAt ? `${values.occurredAt}:00` : toLocalIso(new Date()),
      processedBy: values.processedBy || "Miguel Alves",
    });
  };

  return (
    <>
      <KpiGrid columns="four">
        {TRANSACTION_KPIS.map((kpi) => (
          <FinanceKpiCard key={kpi.label} {...kpi} />
        ))}
      </KpiGrid>
      <FinanceListCard
        rows={records.rows}
        rowKey={transactionKey}
        rowLabel={transactionKey}
        columns={columns}
        searchPlaceholder="Search transactions..."
        searchText={searchText}
        noun="Transactions"
        filters={filters}
        addAction={{ label: "Add Transaction", tone: "primary", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={TRANSACTION_FORM} open={modal.open} onClose={modal.hide} onSubmit={addTransaction} />
    </>
  );
}
