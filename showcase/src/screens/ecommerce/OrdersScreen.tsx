import type { TableColumn } from "@ds";
import {
  ORDERS,
  ORDER_DATE_RANGES,
  ORDER_DELIVERY_FILTERS,
  ORDER_PAYMENT_FILTERS,
  ORDER_STATS,
  ORDER_STATUS_TONE,
  PAYMENT_STATUS_TONE,
  type OrderRow,
} from "@/data/ecommerce/orders";
import { Icon } from "@/components/Icon";
import { formatUsd } from "./lib/format";
import { ECOMMERCE_ROUTES, goTo } from "./lib/navigate";
import { DateTimeCell, IdLink, PersonCell, RowActions } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { PaymentMark } from "./parts/PaymentMark";
import { CountStatCard, StatGrid } from "./parts/StatCards";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { TONE_TEXT } from "./parts/tones";

const filters: ListFilter<OrderRow>[] = [
  { id: "payment", placeholder: "Payment Status", width: "w-44.75", icon: "tabler:credit-card", options: optionsFrom(ORDER_PAYMENT_FILTERS), test: (row, value) => row.paymentStatus === value },
  { id: "delivery", placeholder: "Delivery Status", width: "w-44", icon: "tabler:truck", options: optionsFrom(ORDER_DELIVERY_FILTERS), test: (row, value) => row.orderStatus === value },
  { id: "range", placeholder: "Date Range", width: "w-40.5", icon: "tabler:calendar", options: optionsFrom(ORDER_DATE_RANGES), test: () => true },
];

const columns: TableColumn<OrderRow>[] = [
  { key: "code", header: "Order ID", sortable: true, sortValue: (row) => row.code, render: (row) => <IdLink href={`#${ECOMMERCE_ROUTES.orderDetails}`}>{row.code}</IdLink> },
  { key: "date", header: "Date", sortable: true, sortValue: (row) => row.placed.date, render: (row) => <DateTimeCell value={row.placed} /> },
  { key: "customer", header: "Customer", sortable: true, sortValue: (row) => row.customer.name, render: (row) => <PersonCell person={row.customer} /> },
  { key: "amount", header: "Amount", sortable: true, sortValue: (row) => row.amount, render: (row) => formatUsd(row.amount) },
  {
    key: "payment",
    header: "Payment Status",
    sortable: true,
    sortValue: (row) => row.paymentStatus,
    render: (row) => {
      const tone = PAYMENT_STATUS_TONE[row.paymentStatus];
      return (
        <div className={`flex items-center gap-1 font-semibold ${TONE_TEXT[tone]}`}>
          <Icon name="tabler:circle-filled" />
          {row.paymentStatus}
        </div>
      );
    },
  },
  { key: "status", header: "Order Status", render: (row) => <ToneBadge tone={ORDER_STATUS_TONE[row.orderStatus]}>{row.orderStatus}</ToneBadge> },
  { key: "method", header: "Payment Method", className: "whitespace-nowrap", render: (row) => <PaymentMark brand={row.paymentBrand} label={row.paymentLabel} /> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.code} onView={() => goTo(ECOMMERCE_ROUTES.orderDetails)} onEdit={() => goTo(ECOMMERCE_ROUTES.orderAdd)} /> },
];

export default function OrdersScreen() {
  return (
    <>
      <StatGrid>
        {ORDER_STATS.map((stat) => (
          <CountStatCard key={stat.id} stat={stat} />
        ))}
      </StatGrid>
      <ListCard
        columns={columns}
        rows={ORDERS}
        rowKey={(row) => row.id}
        noun="orders"
        pageSize={8}
        searchPlaceholder="Search order..."
        searchText={(row) => `${row.code} ${row.customer.name} ${row.customer.email}`}
        filters={filters}
        toolbarEnd={
          <ToneButton tone="danger" icon="tabler:plus" onClick={() => goTo(ECOMMERCE_ROUTES.orderAdd)}>
            Add Order
          </ToneButton>
        }
      />
    </>
  );
}
