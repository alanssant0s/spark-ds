import { useState } from "react";
import { Card, Table, TextField, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import { CART_LINES, CART_SHIPPING_PROGRESS, CART_SUMMARY, type CartLine } from "@/data/ecommerce/cart";
import { productImageSrc } from "@/data/ecommerce/images";
import { formatUsd } from "./lib/format";
import { ECOMMERCE_ROUTES, goTo } from "./lib/navigate";
import { Thumb } from "./parts/Thumb";
import { QuantityStepper } from "./parts/QuantityStepper";
import { SummaryCard } from "./parts/SummaryCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

function ShippingBanner() {
  return (
    <div className="mb-4 rounded border border-ds-info/25 bg-ds-info/10 px-4 py-3 text-ds-info">
      <h6 className="mb-2.5 font-ds-secondary text-xs leading-normal font-medium">
        Buy <span className="font-bold text-ds-warning">{CART_SHIPPING_PROGRESS.remaining}</span> more to get <span className="font-semibold">Free Shipping</span>
      </h6>
      <div role="progressbar" aria-label="Free shipping progress" aria-valuenow={CART_SHIPPING_PROGRESS.percent} aria-valuemin={0} aria-valuemax={100} className="h-1 w-full overflow-hidden rounded-full bg-ds-canvas-parchment">
        <div className="h-1 rounded-full bg-ds-warning transition-all" style={{ width: `${CART_SHIPPING_PROGRESS.percent}%` }} />
      </div>
    </div>
  );
}

const SMALL_MUTED_CLASS = "block text-[85%] leading-normal text-ds-ink-muted-48";

function CartTable({ lines, onQuantity, onRemove }: { lines: CartLine[]; onQuantity: (id: string, quantity: number) => void; onRemove: (id: string) => void }) {
  const columns: TableColumn<CartLine>[] = [
    {
      key: "product",
      header: "Product",
      render: (line) => (
        <span className="flex items-center gap-5">
          <Thumb src={productImageSrc("cart", line.name)} name={line.name} className="size-15 rounded" />
          <span>
            {line.discountLabel ? <ToneBadge tone="danger" size="base" className="mb-1.25">{line.discountLabel}</ToneBadge> : null}
            <h6 className="mb-1.25 font-ds-secondary leading-normal font-medium text-ds-ink">{line.name}</h6>
            <small className={SMALL_MUTED_CLASS}>{`Color: ${line.color}`}</small>
            <small className={SMALL_MUTED_CLASS}>{`Model: ${line.model}`}</small>
          </span>
        </span>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (line) =>
        line.originalPrice ? (
          <>
            <span className="font-semibold">{formatUsd(line.unitPrice)}</span>
            <br />
            <small className="text-[85%] text-ds-ink-muted-48 line-through">{formatUsd(line.originalPrice)}</small>
          </>
        ) : (
          formatUsd(line.unitPrice)
        ),
    },
    { key: "quantity", header: "Quantity", render: (line) => <QuantityStepper label={`${line.name} quantity`} value={line.quantity} onChange={(next) => onQuantity(line.id, next)} /> },
    { key: "total", header: "Total", render: (line) => <span className="font-semibold">{formatUsd(line.unitPrice)}</span> },
    {
      key: "remove",
      header: "",
      render: (line) => (
        <button type="button" aria-label={`Remove ${line.name}`} className="cursor-pointer text-ds-ink-muted-48 hover:text-ds-danger" onClick={() => onRemove(line.id)}>
          <Icon name="tabler:x" className="size-4" />
        </button>
      ),
    },
  ];
  return <Table appearance="flush" density="compact" columns={columns} rows={lines} rowKey={(line) => line.id} footerLabel={false} />;
}

export default function CartScreen() {
  const [lines, setLines] = useState<CartLine[]>(CART_LINES);
  const setQuantity = (id: string, quantity: number) => setLines((current) => current.map((line) => (line.id === id ? { ...line, quantity } : line)));
  const remove = (id: string) => setLines((current) => current.filter((line) => line.id !== id));

  return (
    <>
      <ShippingBanner />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card
            title="Shopping Cart"
            actions={
              <button type="button" className="cursor-pointer font-medium text-ds-primary underline underline-offset-4" onClick={() => setLines([])}>
                Clear cart
              </button>
            }
          >
            <CartTable lines={lines} onQuantity={setQuantity} onRemove={remove} />
            <div className="border-t border-ds-hairline pt-7.5">
              <button type="button" className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-ds-primary" onClick={() => goTo(ECOMMERCE_ROUTES.productsGrid)}>
                <Icon name="tabler:arrow-left" />
                Continue Shopping
              </button>
            </div>
          </Card>
        </div>
        <div className="flex flex-col gap-5">
          <SummaryCard
            title="Order Summary"
            rows={[
              { label: CART_SUMMARY.itemsLabel, value: CART_SUMMARY.subtotal },
              { label: "Saving:", value: CART_SUMMARY.saving, tone: "danger" },
              { label: "Tax collected:", value: CART_SUMMARY.tax },
              { label: "Shipping:", value: CART_SUMMARY.shipping },
            ]}
            total={CART_SUMMARY.total}
            footer={
              <>
                <ToneButton tone="danger" className="mb-5 h-11 w-full text-base!" onClick={() => goTo(ECOMMERCE_ROUTES.checkout)}>
                  Proceed to Checkout
                </ToneButton>
                <p className="text-center leading-normal text-ds-ink-muted-48">
                  <a href={`#${ECOMMERCE_ROUTES.checkout}`} className="font-semibold text-ds-primary">Create an account</a>{` and get ${CART_SUMMARY.bonuses} bonuses`}
                </p>
              </>
            }
          />
          <Card title="Apply Coupon Code">
            <p className="mb-4 rounded bg-ds-warning-soft px-4 py-2.5 text-xs leading-normal text-ds-warning">
              Use <strong className="font-bold">{CART_SUMMARY.coupon}</strong>{` to get ${CART_SUMMARY.couponDiscount} off.`}
            </p>
            <div className="flex">
              <TextField aria-label="Coupon code" placeholder="Enter code" className="flex-1" />
              <ToneButton tone="primary" className="rounded-s-none">Apply</ToneButton>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
