import { DropdownMenu, IconButton, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { REFUNDS, REFUND_STATS, REFUND_STATUS_FILTERS, REFUND_STATUS_TONE, type RefundRow } from "@/data/ecommerce/refunds";
import { formatUsd } from "./lib/format";
import { ECOMMERCE_ROUTES } from "./lib/navigate";
import { IdLink, PersonCell, ProductCell } from "./parts/cells";
import { ListCard, optionsFrom, type ListFilter } from "./parts/ListCard";
import { PaymentMark } from "./parts/PaymentMark";
import { CountStatCard, StatGrid } from "./parts/StatCards";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { productImageSrc } from "@/data/ecommerce/images";

const ROW_ACTION_CLASS = "size-8! border! border-ds-hairline! bg-ds-canvas! text-ds-ink-muted-80";
const MORE_ACTIONS = ["View order", "Contact customer", "Add note"] as const;

const filters: ListFilter<RefundRow>[] = [
  { id: "status", placeholder: "Refund Status", width: "w-42.25", icon: "tabler:credit-card-refund", options: optionsFrom(REFUND_STATUS_FILTERS), test: (row, value) => row.status === value },
];

const columns: TableColumn<RefundRow>[] = [
  { key: "order", header: "Order ID", sortable: true, sortValue: (row) => row.orderCode, render: (row) => <IdLink href={`#${ECOMMERCE_ROUTES.orderDetails}`}>{row.orderCode}</IdLink> },
  { key: "product", header: "Product", render: (row) => <ProductCell variant="compact" name={row.product} image={productImageSrc("refunds", row.product)} caption={`SKU: ${row.sku}`} /> },
  { key: "customer", header: "Customer", render: (row) => <PersonCell person={row.customer} /> },
  { key: "reason", header: "Reason", render: (row) => row.reason },
  { key: "payment", header: "Payment", sortable: true, sortValue: (row) => row.paymentBrand, render: (row) => <PaymentMark className="gap-3" brand={row.paymentBrand} label={row.paymentLabel} /> },
  { key: "amount", header: "Amount", sortable: true, sortValue: (row) => row.amount, render: (row) => formatUsd(row.amount) },
  { key: "status", header: "Status", sortable: true, sortValue: (row) => row.status, render: (row) => <ToneBadge tone={REFUND_STATUS_TONE[row.status]}>{row.status}</ToneBadge> },
  { key: "requested", header: "Requested", render: (row) => row.requested },
  { key: "processed", header: "Processed", render: (row) => row.processed },
  {
    key: "actions",
    header: "Actions",
    align: "center",
    render: (row) => (
      <span className="inline-flex items-center gap-1.25">
        <IconButton label={`Approve ${row.orderCode}`} className={ROW_ACTION_CLASS}>
          <Icon name="tabler:check" />
        </IconButton>
        <IconButton label={`Reject ${row.orderCode}`} className={ROW_ACTION_CLASS}>
          <Icon name="tabler:x" />
        </IconButton>
        <IconButton label={`Delete ${row.orderCode}`} className={ROW_ACTION_CLASS}>
          <Icon name="tabler:trash" />
        </IconButton>
        <DropdownMenu
          trigger={
            <IconButton label={`More actions for ${row.orderCode}`} className={ROW_ACTION_CLASS}>
              <Icon name="tabler:dots-vertical" />
            </IconButton>
          }
          items={MORE_ACTIONS.map((action) => ({ id: action, label: action, onSelect: () => undefined }))}
        />
      </span>
    ),
  },
];

export default function RefundsScreen() {
  return (
    <>
      <StatGrid>
        {REFUND_STATS.map((stat) => (
          <CountStatCard key={stat.id} stat={stat} iconPosition="start" uppercaseLabel={false} />
        ))}
      </StatGrid>
      <ListCard
        columns={columns}
        rows={REFUNDS}
        rowKey={(row) => row.id}
        noun="refunds"
        pageSize={8}
        searchPlaceholder="Search refunds..."
        searchText={(row) => `${row.orderCode} ${row.product} ${row.customer.name} ${row.reason}`}
        filters={filters}
        toolbarEnd={
          <ToneButton tone="primary" icon="tabler:plus">
            Create Refund
          </ToneButton>
        }
      />
    </>
  );
}
