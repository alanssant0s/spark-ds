import type { TableColumn } from "@ds";
import { CATEGORY_FORM } from "@/data/finance/forms";
import { EXPENSE_CATEGORY_ROWS, type CategoryStatus, type ExpenseCategoryRow } from "@/data/finance/expense-categories";
import { DateTimeCell, StrongText } from "./parts/cells";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { dateSortValue, formatMoney } from "./parts/format";
import { nextSequentialId, toLocalIso } from "./parts/ids";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { ToneBadge } from "./parts/ToneBadge";
import { CATEGORY_STATUS_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const categoryKey = (row: ExpenseCategoryRow) => row.id;

const columns: TableColumn<ExpenseCategoryRow>[] = [
  { key: "id", header: "ID", sortable: true, sortValue: (row) => row.id, render: (row) => <StrongText>{row.id}</StrongText> },
  { key: "name", header: "Category Name", sortable: true, sortValue: (row) => row.name, render: (row) => row.name },
  { key: "total", header: "Total Expenses", sortable: true, sortValue: (row) => row.totalExpenses, render: (row) => formatMoney(row.totalExpenses) },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <ToneBadge tone={CATEGORY_STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  },
  { key: "updated", header: "Last Updated", sortable: true, sortValue: (row) => dateSortValue(row.updatedAt), render: (row) => <DateTimeCell iso={row.updatedAt} /> },
];

const filters: ListFilter<ExpenseCategoryRow>[] = [
  {
    id: "status",
    label: "Status",
    options: [
      { value: "Active", label: "Active" },
      { value: "Inactive", label: "Inactive" },
    ],
    matches: (row, value) => row.status === value,
  },
];

const searchText = (row: ExpenseCategoryRow) => `${row.id} ${row.name}`;

export default function ExpenseCategoryScreen() {
  const records = useRecords(EXPENSE_CATEGORY_ROWS, categoryKey);
  const modal = useFormModal();

  const addCategory = (values: FormValues) =>
    records.add({
      id: nextSequentialId("#CAT-", records.rows.map(categoryKey)),
      name: values.name ?? "",
      totalExpenses: 0,
      status: (values.status as CategoryStatus) || "Active",
      updatedAt: toLocalIso(new Date()),
    });

  return (
    <>
      <FinanceListCard
        rows={records.rows}
        rowKey={categoryKey}
        rowLabel={categoryKey}
        columns={columns}
        searchPlaceholder="Search categories..."
        searchText={searchText}
        noun="Expense Categories"
        filters={filters}
        hideViewAction
        actionsAlign="right"
        addAction={{ label: "Add Category", tone: "primary", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={CATEGORY_FORM} open={modal.open} onClose={modal.hide} onSubmit={addCategory} />
    </>
  );
}
