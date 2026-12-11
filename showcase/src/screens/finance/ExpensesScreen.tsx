import type { TableColumn } from "@ds";
import { EXPENSE_KPIS } from "@/data/finance/kpis";
import { EXPENSE_CATEGORIES, EXPENSE_ROWS, EXPENSE_STATUSES, type ExpenseRow, type ExpenseStatus } from "@/data/finance/expenses";
import { EXPENSE_FORM } from "@/data/finance/forms";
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
import { EXPENSE_STATUS_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const expenseKey = (row: ExpenseRow) => row.id;

const columns: TableColumn<ExpenseRow>[] = [
  { key: "id", header: "ID", sortable: true, sortValue: (row) => row.id, render: (row) => <StrongText>{row.id}</StrongText> },
  { key: "title", header: "Expense Title", render: (row) => row.title },
  { key: "category", header: "Category", sortable: true, sortValue: (row) => row.category, render: (row) => row.category },
  { key: "payment", header: "Payment Method", render: (row) => <PaymentMethodCell payment={row.payment} /> },
  { key: "amount", header: "Amount", sortable: true, sortValue: (row) => row.amount, render: (row) => formatMoney(row.amount) },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <ToneBadge tone={EXPENSE_STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  },
  { key: "date", header: "Date", sortable: true, sortValue: (row) => dateSortValue(row.occurredAt), render: (row) => <DateTimeCell iso={row.occurredAt} /> },
  { key: "addedBy", header: "Added By", sortable: true, sortValue: (row) => row.addedBy, render: (row) => <PersonCell name={row.addedBy} /> },
];

const filters: ListFilter<ExpenseRow>[] = [
  {
    id: "category",
    label: "Category",
    options: EXPENSE_CATEGORIES.map((category) => ({ value: category, label: category })),
    matches: (row, value) => row.category === value,
    width: "w-37.25",
  },
  {
    id: "status",
    label: "Status",
    options: EXPENSE_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-38.75",
  },
];

const searchText = (row: ExpenseRow) => `${row.id} ${row.title} ${row.category} ${row.addedBy} ${paymentLabel(row.payment)}`;

export default function ExpensesScreen() {
  const records = useRecords(EXPENSE_ROWS, expenseKey);
  const modal = useFormModal();

  const addExpense = (values: FormValues) => {
    records.add({
      id: nextSequentialId("#EXP-", records.rows.map(expenseKey)),
      title: values.title ?? "",
      category: values.category ?? "",
      payment: paymentFromLabel(values.payment),
      amount: Number(values.amount) || 0,
      status: (values.status as ExpenseStatus) || "Pending",
      occurredAt: values.occurredAt ? `${values.occurredAt}:00` : toLocalIso(new Date()),
      addedBy: "Miguel Alves",
    });
  };

  return (
    <>
      <KpiGrid columns="four">
        {EXPENSE_KPIS.map((kpi) => (
          <FinanceKpiCard key={kpi.label} {...kpi} />
        ))}
      </KpiGrid>
      <FinanceListCard
        rows={records.rows}
        rowKey={expenseKey}
        rowLabel={expenseKey}
        columns={columns}
        searchPlaceholder="Search expenses..."
        searchText={searchText}
        noun="Expenses"
        filters={filters}
        addAction={{ label: "Add Expense", tone: "primary", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={EXPENSE_FORM} open={modal.open} onClose={modal.hide} onSubmit={addExpense} />
    </>
  );
}
