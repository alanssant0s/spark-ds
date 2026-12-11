import type { TableColumn } from "@ds";
import { DISCOUNT_FORM } from "@/data/finance/forms";
import {
  DISCOUNT_ROWS,
  DISCOUNT_STATUSES,
  DISCOUNT_TYPE_OPTIONS,
  type DiscountRow,
  type DiscountType,
} from "@/data/finance/discounts";
import { TitleCell } from "./parts/cells";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { dateSortValue, formatDate, formatMoney, formatPercent } from "./parts/format";
import { toLocalDate } from "./parts/ids";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { StatusDot, ToneBadge } from "./parts/ToneBadge";
import { DISCOUNT_STATUS_TONE, DISCOUNT_TYPE_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const DATE_TEMPLATE = "d MMM, yyyy";
const NO_VALUE = "-";
const MONEY = { fractionDigits: 0 } as const;
const DISCOUNT_PAGE_SIZE = 10;

const discountKey = (row: DiscountRow) => row.name;

const columns: TableColumn<DiscountRow>[] = [
  {
    key: "name",
    header: "Discount Name",
    sortable: true,
    sortValue: (row) => row.name,
    render: (row) => <TitleCell title={row.name} subtitle={row.description} />,
  },
  {
    key: "type",
    header: "Discount Type",
    sortable: true,
    sortValue: (row) => row.type,
    render: (row) => <ToneBadge tone={DISCOUNT_TYPE_TONE[row.type]} className="text-[11px]!">{row.type}</ToneBadge>,
  },
  { key: "value", header: "Discount Value", sortable: true, sortValue: (row) => row.value ?? NO_VALUE, render: (row) => row.value ?? NO_VALUE },
  {
    key: "start",
    header: "Start Date",
    sortable: true,
    sortValue: (row) => dateSortValue(row.startsOn),
    render: (row) => formatDate(row.startsOn, DATE_TEMPLATE),
  },
  {
    key: "end",
    header: "End Date",
    sortable: true,
    sortValue: (row) => dateSortValue(row.endsOn),
    render: (row) => formatDate(row.endsOn, DATE_TEMPLATE),
  },
  { key: "min", header: "Min Purchase", sortable: true, sortValue: (row) => row.minPurchase, render: (row) => formatMoney(row.minPurchase, MONEY) },
  { key: "max", header: "Max Discount", sortable: true, sortValue: (row) => row.maxDiscount ?? Number.NEGATIVE_INFINITY, render: (row) => (row.maxDiscount === null ? NO_VALUE : formatMoney(row.maxDiscount, MONEY)) },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusDot tone={DISCOUNT_STATUS_TONE[row.status]}>{row.status}</StatusDot>,
  },
];

const filters: ListFilter<DiscountRow>[] = [
  {
    id: "status",
    label: "Discount Status",
    options: DISCOUNT_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-44.75",
  },
  {
    id: "type",
    label: "Discount Type",
    options: DISCOUNT_TYPE_OPTIONS,
    matches: (row, value) => row.type === value,
    width: "w-60.75",
  },
];

const searchText = (row: DiscountRow) => `${row.name} ${row.description} ${row.type}`;

function displayValue(type: DiscountType, raw: string | undefined): string | null {
  const amount = Number(raw);
  if (type === "BOGO" || raw === undefined || raw === "" || !Number.isFinite(amount)) return null;
  return type === "Percentage" ? formatPercent(amount) : formatMoney(amount, MONEY);
}

export default function DiscountsScreen() {
  const records = useRecords(DISCOUNT_ROWS, discountKey);
  const modal = useFormModal();

  const addDiscount = (values: FormValues) => {
    const type: DiscountType = values.type === "Flat" || values.type === "BOGO" ? values.type : "Percentage";
    const today = toLocalDate(new Date());
    records.add({
      name: values.name ?? "",
      description: values.description ?? "",
      type,
      value: displayValue(type, values.value),
      startsOn: values.startsOn || today,
      endsOn: values.endsOn || today,
      minPurchase: Number(values.minPurchase) || 0,
      maxDiscount: values.maxDiscount ? Number(values.maxDiscount) : null,
      status: values.active ? "Active" : "Disabled",
    });
  };

  return (
    <>
      <FinanceListCard
        rows={records.rows}
        rowKey={discountKey}
        rowLabel={discountKey}
        columns={columns}
        searchPlaceholder="Search discount..."
        searchText={searchText}
        noun="Discounts"
        filters={filters}
        defaultPageSize={DISCOUNT_PAGE_SIZE}
        addAction={{ label: "Add Discount", tone: "danger", placement: "end", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={DISCOUNT_FORM} open={modal.open} onClose={modal.hide} onSubmit={addDiscount} />
    </>
  );
}
