import type { TableColumn } from "@ds";
import {
  PURCHASE_ORDERS,
  PURCHASE_PAYMENT_FILTERS,
  PURCHASE_PAYMENT_TONE,
  PURCHASE_STATUS_FILTERS,
  PURCHASE_STATUS_TONE,
  type PurchaseOrderRow,
} from "@/data/ecommerce/purchase-orders";
import { formatUsd } from "./lib/format";
import { RowActions } from "./parts/cells";
import { TEXT_2XS_CLASS } from "./parts/tones";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const filters: ListFilter<PurchaseOrderRow>[] = [
  { id: "payment", placeholder: "Payment Status", width: "w-44.75", icon: "tabler:credit-card", options: optionsFrom(PURCHASE_PAYMENT_FILTERS), test: (row, value) => row.payment === value },
  { id: "status", placeholder: "Order Status", width: "w-50", icon: "tabler:truck", options: optionsFrom(PURCHASE_STATUS_FILTERS), test: (row, value) => row.status === value },
];

const columns: TableColumn<PurchaseOrderRow>[] = [
  { key: "po", header: "PO Number", sortable: true, sortValue: (row) => row.poNumber, render: (row) => <a href="#" className="font-semibold text-ds-ink hover:text-ds-primary">{row.poNumber}</a> },
  {
    key: "supplier",
    header: "Supplier",
    sortable: true,
    sortValue: (row) => row.supplier,
   
    render: (row) => (
      <div>
        <h6 className="font-ds-secondary leading-normal font-medium text-ds-ink">{row.supplier}</h6>
        <p className="text-xs leading-normal text-ds-ink-muted-48">{row.supplierEmail}</p>
      </div>
    ),
  },
  { key: "items", header: "Items", sortable: true, sortValue: (row) => row.items, render: (row) => `${row.items} Items` },
  {
    key: "ordered",
    header: "Order Date",
    sortable: true,
    sortValue: (row) => row.orderDate.date,
   
    render: (row) => (
      <>
        {row.orderDate.date} <small className={`text-ds-ink-muted-48 ${TEXT_2XS_CLASS}`}>{row.orderDate.time}</small>
      </>
    ),
  },
  {
    key: "delivery",
    header: "Delivery Date",
   
    render: (row) => (
      <>
        {row.delivery.date} <small className={`text-ds-ink-muted-48 ${TEXT_2XS_CLASS}`}>{row.delivery.state}</small>
      </>
    ),
  },
  { key: "total", header: "Total Amount", sortable: true, sortValue: (row) => row.total, render: (row) => <h5 className="font-ds-secondary text-sm leading-normal font-medium text-ds-ink">{formatUsd(row.total)}</h5> },
  { key: "payment", header: "Payment Status", render: (row) => <ToneBadge tone={PURCHASE_PAYMENT_TONE[row.payment]} size="sm" className="py-0.5">{row.payment}</ToneBadge> },
  { key: "status", header: "Order Status", render: (row) => <ToneBadge tone={PURCHASE_STATUS_TONE[row.status]} size="sm" className="py-0.5">{row.status}</ToneBadge> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.poNumber} /> },
];

export default function PurchasedOrdersScreen() {
  return (
    <ListCard
      columns={columns}
      rows={PURCHASE_ORDERS}
      rowKey={(row) => row.id}
      noun="purchase orders"
      pageSize={10}
      searchPlaceholder="Search purchase orders..."
      searchText={(row) => `${row.poNumber} ${row.supplier} ${row.supplierEmail}`}
      filters={filters}
      toolbarEnd={
        <ToneButton tone="danger" icon="tabler:plus">
          Create PO
        </ToneButton>
      }
    />
  );
}
