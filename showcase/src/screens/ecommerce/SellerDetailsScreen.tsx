import { Card, DropdownMenu, IconButton, TextArea } from "@ds";
import type { TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { PRODUCT_STATUS_TONE } from "@/data/ecommerce/products";
import { SELLER_DETAIL, SELLER_PRODUCTS, type SellerProduct } from "@/data/ecommerce/sellers";
import { formatUsd } from "./lib/format";
import { ProductCell, RowActions } from "./parts/cells";
import { ListCard } from "./parts/ListCard";
import { SellerOverviewChart } from "./parts/SellerOverviewChart";
import { MetricStatCard } from "./parts/StatCards";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { productImageSrc } from "@/data/ecommerce/images";
import { sellerImageSrc } from "@/data/ecommerce/images";
import { Thumb } from "./parts/Thumb";

const PROFILE_MENU = ["Edit profile", "Report"] as const;

const columns: TableColumn<SellerProduct>[] = [
  { key: "product", header: "Product", sortable: true, sortValue: (row) => row.name, render: (row) => <ProductCell name={row.name} image={productImageSrc("seller-details", row.name)} /> },
  { key: "category", header: "Category", sortable: true, sortValue: (row) => row.category, render: (row) => row.category },
  { key: "stock", header: "Stock", sortable: true, sortValue: (row) => row.stock, render: (row) => <h5 className="font-ds-secondary text-sm leading-normal font-medium">{row.stock}</h5> },
  { key: "price", header: "Price", sortable: true, sortValue: (row) => row.price, render: (row) => formatUsd(row.price) },
  { key: "orders", header: "Orders", sortable: true, sortValue: (row) => row.orders, render: (row) => row.orders },
  { key: "status", header: "Status", render: (row) => <ToneBadge tone={PRODUCT_STATUS_TONE[row.status]} size="sm">{row.status}</ToneBadge> },
  { key: "actions", header: "Actions", align: "center", render: (row) => <RowActions subject={row.name} /> },
];

function ProfileCard() {
  return (
    <Card flush className="lg:self-start">
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 rounded border border-ds-canvas-parchment bg-ds-canvas-parchment/15 p-2.5">
          <div className="items-center gap-5 md:flex">
            <Thumb src={sellerImageSrc(SELLER_DETAIL.name)} name={SELLER_DETAIL.name} className="size-12 rounded-full" />
            <div>
              <h4 className="mb-1.25 font-ds-secondary text-sm leading-normal font-bold whitespace-nowrap text-ds-ink">{SELLER_DETAIL.name}</h4>
              <p className="text-sm leading-normal text-ds-ink-muted-48">{SELLER_DETAIL.since}</p>
            </div>
          </div>
          <DropdownMenu
            align="right"
            trigger={
              <IconButton label="Seller options">
                <Icon name="tabler:dots" className="size-6" />
              </IconButton>
            }
            items={PROFILE_MENU.map((item) => ({ id: item, label: item, danger: item === "Report", onSelect: () => undefined }))}
          />
        </div>
        <ul className="mt-5">
          {SELLER_DETAIL.facts.map((fact) => (
            <li key={fact.id} className="mb-2.5 flex items-center gap-2.5">
              <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded bg-ds-canvas-parchment text-ds-ink-muted-48">
                <Icon name={fact.icon} className="size-4.5" />
              </span>
              <p className="text-sm leading-normal text-ds-ink">
                {fact.label}{" "}
                <span className={`font-semibold ${"link" in fact && fact.link ? "text-ds-primary" : ""}`}>{fact.value}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-dashed border-ds-hairline p-5">
        <h5 className="mb-5 font-ds-secondary text-sm leading-normal font-medium text-ds-ink">Contact Seller</h5>
        <TextArea rows={4} placeholder="Enter your messages..." aria-label="Message to the seller" />
        <div className="mt-5 text-end">
          <ToneButton tone="primary">Send Messages</ToneButton>
        </div>
      </div>
    </Card>
  );
}

export default function SellerDetailsScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
      <ProfileCard />
      <div className="flex min-w-0 flex-col gap-5 lg:col-span-3">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
          {SELLER_DETAIL.metrics.map((metric) => (
            <MetricStatCard key={metric.id} title={metric.title} value={metric.value} icon={metric.icon} tone={metric.tone} footLabel={metric.footLabel} footValue={metric.footValue} solidIcon plain />
          ))}
        </div>
        <Card title="Seller Overview">
          <SellerOverviewChart />
        </Card>
        <h4 className="my-2.5 font-ds-secondary text-lg leading-normal font-medium text-ds-ink">My Products</h4>
        <ListCard
          columns={columns}
          rows={SELLER_PRODUCTS}
          rowKey={(row) => row.id}
          noun="products"
          pageSize={8}
          searchPlaceholder="Search product name..."
          toolbarEnd={
            <ToneButton tone="danger" icon="tabler:plus">
              Add Product
            </ToneButton>
          }
          searchText={(row) => `${row.name} ${row.category}`}
        />
      </div>
    </div>
  );
}
