import { Card, DropdownMenu, IconButton } from "@ds";
import { Icon } from "@/components/Icon";
import { ORDER_DETAIL, ORDER_STATUS_TONE, PAYMENT_STATUS_TONE } from "@/data/ecommerce/orders";
import { ECOMMERCE_ROUTES, goTo } from "./lib/navigate";
import { cardLogoSrc } from "@/data/ecommerce/images";
import { OrderSummaryTable } from "./parts/OrderSummaryTable";
import { avatarSrcFor } from "@/data/ecommerce/avatars";
import { Thumb } from "./parts/Thumb";
import { ShippingTimeline } from "./parts/ShippingTimeline";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";

const detail = ORDER_DETAIL;

/** Separa "24 Apr, 2025 10:10 AM" em data e hora (as duas últimas palavras). */
function splitPlaced(label: string): [string, string] {
  const words = label.split(" ");
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

function EditButton({ label }: { label: string }) {
  return (
    <IconButton label={label} className="size-8! rounded-full! border! border-ds-hairline! bg-ds-canvas!">
      <Icon name="tabler:pencil" className="size-4.5" />
    </IconButton>
  );
}

function OrderHeaderCard() {
  const [placedDate, placedTime] = splitPlaced(detail.placedLabel);
  return (
    <Card flush>
      <div className="block items-start p-7.5 md:flex">
        <div>
          <h3 className="mb-1.25 flex items-center font-ds-secondary text-lg leading-normal font-medium text-ds-ink">{`Order ${detail.code}`}</h3>
          <p className="mb-5 leading-normal text-ds-ink-muted-48">
            <Icon name="tabler:calendar" className="inline align-middle" /> {placedDate} <small className="text-[85%] text-ds-ink-muted-48">{placedTime}</small>
          </p>
          <div className="flex items-center gap-1">
            <ToneBadge tone={PAYMENT_STATUS_TONE[detail.paymentStatus]} size="sm" className="px-[8.8px] py-0.5">
              <Icon name="tabler:circle-filled" className="size-3.5" /> {detail.paymentStatus}
            </ToneBadge>
            <ToneBadge tone={ORDER_STATUS_TONE[detail.orderStatus]} size="sm" className="px-[8.8px] py-0.5">
              <Icon name="tabler:truck" className="size-3.5" /> {detail.orderStatus}
            </ToneBadge>
          </div>
        </div>
        <div className="mt-4 flex gap-1 md:mt-0 md:ms-auto">
          <ToneButton tone="light" icon="tabler:pencil" onClick={() => goTo(ECOMMERCE_ROUTES.orderAdd)}>Modify</ToneButton>
          <ToneButton tone="danger" icon="tabler:trash">Delete</ToneButton>
        </div>
      </div>
      <div className="px-7.5 py-5">
        <h4 className="mb-5 font-ds-secondary text-sm leading-normal font-medium text-ds-ink">Order Summary</h4>
        <OrderSummaryTable lines={detail.lines} totals={detail.summary} grandTotal={detail.grandTotal} />
      </div>
    </Card>
  );
}

/** "Rua, Apto, Cidade, UF CEP, País" em quatro linhas, como no Spark. */
function AddressLines({ address, className }: { address: string; className: string }) {
  const [street, unit, city, region, country] = address.split(", ");
  const lines = [`${street},`, `${unit},`, `${city}, ${region},`, country];
  return (
    <p className={className}>
      {lines.map((line, index) => (
        <span key={line}>
          {index > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </p>
  );
}

const CARD_NAME_CLASS = "font-ds-secondary text-sm leading-normal font-medium text-ds-ink";

function CustomerCard() {
  const customer = detail.customer;
  const facts = [
    { icon: "tabler:mail", value: customer.email },
    { icon: "tabler:phone", value: customer.phone },
    { icon: "tabler:map-pin", value: customer.location },
  ];
  return (
    <Card title="Customer Details" actions={<EditButton label="Edit customer" />}>
      <div className="mb-7.5 flex items-center">
        <Thumb src={avatarSrcFor(customer.name)} name={customer.name} className="me-2.5 size-11 rounded-full" />
        <div>
          <h5 className="mb-1.25 flex items-center">
            <a href="#apps-ecommerce-order-details" className={`${CARD_NAME_CLASS} transition hover:text-ds-primary`}>{customer.name}</a>
            <img src={`${import.meta.env.BASE_URL}images/flags/gb.svg`} alt="UK" className="ms-2.5 size-4 rounded-full" />
          </h5>
          <p className="leading-normal text-ds-ink-muted-48">{customer.since}</p>
        </div>
        <div className="ms-auto">
          <DropdownMenu
            trigger={<IconButton label="Customer options" className="size-9.5!"><Icon name="tabler:dots-vertical" className="size-5" /></IconButton>}
            items={["Share", "Edit", "Block", "Delete"].map((item) => ({ id: item, label: item, onSelect: () => undefined }))}
          />
        </div>
      </div>
      <ul className="flex flex-col gap-2.5 text-ds-ink-muted-48">
        {facts.map((fact) => (
          <li key={fact.value} className="flex items-center gap-2.5">
            <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full bg-ds-canvas-parchment text-ds-ink">
              <Icon name={fact.icon} className="size-3.5" />
            </span>
            <h5 className="font-ds-secondary text-sm leading-normal font-medium">{fact.value}</h5>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ShippingCard() {
  const shipping = detail.shipping;
  return (
    <Card title="Shipping Address" actions={<EditButton label="Edit shipping address" />}>
      <div role="img" aria-label="Map preview" className="mb-6 flex h-45 items-center justify-center bg-ds-canvas-parchment text-ds-ink-muted-48">
        <Icon name="tabler:map-pin" className="size-8 text-ds-danger" />
      </div>
      <div className="my-5">
        <div className="flex items-center justify-between">
          <h5 className={`mb-2.5 ${CARD_NAME_CLASS}`}>{shipping.name}</h5>
          <ToneBadge tone="success" size="sm" className="font-semibold">{shipping.badge}</ToneBadge>
        </div>
        <AddressLines address={shipping.address} className="mb-1.25 leading-normal text-ds-ink-muted-48" />
        <p className="mb-5 leading-normal text-ds-ink-muted-48">
          <strong className="font-semibold">Phone:</strong> {shipping.phone}
          <br />
          <strong className="font-semibold">Email:</strong> {shipping.email}
        </p>
      </div>
      <div className="rounded-sm bg-ds-warning-soft px-4 py-3 text-ds-warning">
        <h6 className="mb-2.5 font-ds-secondary text-xs leading-normal font-medium">Delivery Instructions:</h6>
        <p className="leading-normal italic">{shipping.instructions}</p>
      </div>
    </Card>
  );
}

function BillingCard() {
  const billing = detail.billing;
  return (
    <Card title="Billing Details" actions={<EditButton label="Edit billing details" />}>
      <div className="mb-2.5 flex items-center justify-between">
        <h5 className={CARD_NAME_CLASS}>{billing.name}</h5>
        <ToneBadge tone="primary" size="sm" className="font-semibold">{billing.badge}</ToneBadge>
      </div>
      <AddressLines address={billing.address} className="border-b border-ds-hairline pb-4 leading-normal text-ds-ink-muted-48" />
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-2.5">
          <img src={cardLogoSrc("mastercard")} alt="Mastercard" className="size-8 rounded" />
          <div>
            <h5 className="mb-1.25 font-ds-secondary text-xs leading-normal font-medium text-ds-ink">{billing.cardLabel}</h5>
            <p className="text-xs leading-normal text-ds-ink-muted-48">{billing.expiry}</p>
          </div>
        </div>
        <ToneBadge tone="success" size="sm">{billing.paidLabel}</ToneBadge>
      </div>
    </Card>
  );
}

export default function OrderDetailsScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
      <div className="flex min-w-0 flex-col gap-5 lg:col-span-3">
        <OrderHeaderCard />
        <Card title="Shipping Activity" bodyClassName="p-7.5">
          <ShippingTimeline steps={detail.timeline} trackingNo={detail.trackingNo} />
        </Card>
      </div>
      <div className="flex flex-col gap-5">
        <CustomerCard />
        <ShippingCard />
        <BillingCard />
      </div>
    </div>
  );
}
