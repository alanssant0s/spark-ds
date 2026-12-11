import type { TableColumn } from "@ds";
import { INCOME_KPIS } from "@/data/finance/kpis";
import { INCOME_FORM } from "@/data/finance/forms";
import { INCOME_ROWS, INCOME_SOURCES, INCOME_STATUSES, type IncomeRow, type IncomeStatus } from "@/data/finance/income";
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
import { INCOME_STATUS_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const incomeKey = (row: IncomeRow) => row.id;

const columns: TableColumn<IncomeRow>[] = [
  { key: "id", header: "ID", sortable: true, sortValue: (row) => row.id, render: (row) => <StrongText>{row.id}</StrongText> },
  { key: "title", header: "Income Title", render: (row) => row.title },
  { key: "source", header: "Source", sortable: true, sortValue: (row) => row.source, render: (row) => row.source },
  { key: "payment", header: "Payment Type", render: (row) => <PaymentMethodCell payment={row.payment} /> },
  { key: "amount", header: "Amount", sortable: true, sortValue: (row) => row.amount, render: (row) => formatMoney(row.amount) },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <ToneBadge tone={INCOME_STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  },
  { key: "date", header: "Date", sortable: true, sortValue: (row) => dateSortValue(row.occurredAt), render: (row) => <DateTimeCell iso={row.occurredAt} /> },
  { key: "receivedBy", header: "Received By", sortable: true, sortValue: (row) => row.receivedBy, render: (row) => <PersonCell name={row.receivedBy} /> },
];

const filters: ListFilter<IncomeRow>[] = [
  {
    id: "source",
    label: "Source",
    options: INCOME_SOURCES.map((source) => ({ value: source, label: source })),
    matches: (row, value) => row.source === value,
    width: "w-39",
  },
  {
    id: "status",
    label: "Status",
    options: INCOME_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-35",
  },
];

const searchText = (row: IncomeRow) => `${row.id} ${row.title} ${row.source} ${row.receivedBy} ${paymentLabel(row.payment)}`;

export default function IncomeScreen() {
  const records = useRecords(INCOME_ROWS, incomeKey);
  const modal = useFormModal();

  const addIncome = (values: FormValues) =>
    records.add({
      id: nextSequentialId("#INC-", records.rows.map(incomeKey)),
      title: values.title ?? "",
      source: values.source ?? "",
      payment: paymentFromLabel(values.payment),
      amount: Number(values.amount) || 0,
      status: (values.status as IncomeStatus) || "Received",
      occurredAt: values.occurredAt ? `${values.occurredAt}:00` : toLocalIso(new Date()),
      receivedBy: values.receivedBy || "Miguel Alves",
    });

  return (
    <>
      <KpiGrid columns="four">
        {INCOME_KPIS.map((kpi) => (
          <FinanceKpiCard key={kpi.label} valueSize="lg" {...kpi} />
        ))}
      </KpiGrid>
      <FinanceListCard
        rows={records.rows}
        rowKey={incomeKey}
        rowLabel={incomeKey}
        columns={columns}
        searchPlaceholder="Search income..."
        searchText={searchText}
        noun="Income Records"
        filters={filters}
        addAction={{ label: "Add Income", tone: "primary", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={INCOME_FORM} open={modal.open} onClose={modal.hide} onSubmit={addIncome} />
    </>
  );
}
