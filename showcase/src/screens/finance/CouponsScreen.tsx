import type { TableColumn } from "@ds";
import { COUPON_KPIS } from "@/data/finance/kpis";
import {
  COUPON_ROWS,
  COUPON_STATUSES,
  COUPON_TYPE_OPTIONS,
  type CouponRow,
  type CouponStatus,
  type CouponType,
} from "@/data/finance/coupons";
import { COUPON_FORM } from "@/data/finance/forms";
import { TitleCell } from "./parts/cells";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { dateSortValue, formatDate, formatMoney, formatPercent } from "./parts/format";
import { toLocalDate } from "./parts/ids";
import { KpiGrid, PromoKpiCard } from "./parts/KpiCards";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { StatusDot, ToneBadge } from "./parts/ToneBadge";
import { COUPON_STATUS_TONE, COUPON_TYPE_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const DATE_TEMPLATE = "d MMM, yyyy";
const NO_VALUE = "-";

const couponKey = (row: CouponRow) => row.code;

const columns: TableColumn<CouponRow>[] = [
  {
    key: "code",
    header: "Coupon Code",
    sortable: true,
    sortValue: (row) => row.code,
    render: (row) => <TitleCell title={row.code} subtitle={row.description} />,
  },
  {
    key: "type",
    header: "Discount Type",
    sortable: true,
    sortValue: (row) => row.type,
    render: (row) => <ToneBadge tone={COUPON_TYPE_TONE[row.type]} className="text-xs!">{row.type}</ToneBadge>,
  },
  { key: "value", header: "Discount Value", sortable: true, sortValue: (row) => row.value, render: (row) => row.value ?? NO_VALUE },
  {
    key: "start",
    header: "Start Date",
    sortable: true,
    sortValue: (row) => dateSortValue(row.startsOn),
    render: (row) => <>{formatDate(row.startsOn, DATE_TEMPLATE)}</>,
  },
  {
    key: "end",
    header: "Expiry Date",
    sortable: true,
    sortValue: (row) => dateSortValue(row.endsOn),
    render: (row) => <>{formatDate(row.endsOn, DATE_TEMPLATE)}</>,
  },
  {
    key: "limit",
    header: "Usage Limit",
    sortable: true,
    sortValue: (row) => row.usageLimit ?? Number.POSITIVE_INFINITY,
    render: (row) => (row.usageLimit === null ? "Unlimited" : row.usageLimit),
  },
  { key: "used", header: "Used", sortable: true, sortValue: (row) => row.used, render: (row) => row.used },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusDot tone={COUPON_STATUS_TONE[row.status]}>{row.status}</StatusDot>,
  },
];

const filters: ListFilter<CouponRow>[] = [
  {
    id: "status",
    label: "Coupon Status",
    options: COUPON_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-43",
  },
  {
    id: "type",
    label: "Coupon Type",
    options: COUPON_TYPE_OPTIONS,
    matches: (row, value) => row.type === value,
    width: "w-42",
  },
];

const searchText = (row: CouponRow) => `${row.code} ${row.description} ${row.type}`;

function displayValue(type: CouponType, raw: string | undefined): string | null {
  const amount = Number(raw);
  if (type === "Free Shipping" || !Number.isFinite(amount) || raw === undefined || raw === "") return null;
  return type === "Percentage" ? formatPercent(amount) : formatMoney(amount, { fractionDigits: 0 });
}

export default function CouponsScreen() {
  const records = useRecords(COUPON_ROWS, couponKey);
  const modal = useFormModal();

  const addCoupon = (values: FormValues) => {
    const type = (values.type as CouponType) || "Percentage";
    const status: CouponStatus = values.active ? "Active" : "Disabled";
    const today = toLocalDate(new Date());
    records.add({
      code: (values.code ?? "").toUpperCase(),
      description: values.description ?? "",
      type,
      value: displayValue(type, values.value),
      startsOn: values.startsOn || today,
      endsOn: values.endsOn || today,
      usageLimit: values.usageLimit ? Number(values.usageLimit) : null,
      used: 0,
      status,
    });
  };

  return (
    <>
      <KpiGrid columns="five">
        {COUPON_KPIS.map((kpi) => (
          <PromoKpiCard key={kpi.label} {...kpi} />
        ))}
      </KpiGrid>
      <FinanceListCard
        rows={records.rows}
        rowKey={couponKey}
        rowLabel={couponKey}
        columns={columns}
        searchPlaceholder="Search coupon..."
        searchText={searchText}
        noun="coupons"
        filters={filters}
        addAction={{ label: "Add Coupon", tone: "danger", placement: "end", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={COUPON_FORM} open={modal.open} onClose={modal.hide} onSubmit={addCoupon} />
    </>
  );
}
