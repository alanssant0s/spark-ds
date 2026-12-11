import { useState, type ComponentType } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { CHECKOUT_ITEMS, CHECKOUT_STEPS, CHECKOUT_SUMMARY, type CheckoutStepId } from "@/data/ecommerce/checkout";
import { productImageSrc } from "@/data/ecommerce/images";
import { formatUsd } from "./lib/format";
import { ECOMMERCE_ROUTES } from "./lib/navigate";
import { Thumb } from "./parts/Thumb";
import { SummaryCard } from "./parts/SummaryCard";
import { ToneBadge } from "./parts/ToneBadge";
import { ToneButton } from "./parts/ToneButton";
import { BillingStep } from "./parts/checkout/BillingStep";
import { FinishStep } from "./parts/checkout/FinishStep";
import { PaymentStep } from "./parts/checkout/PaymentStep";
import { ShippingStep } from "./parts/checkout/ShippingStep";

const STEP_COMPONENTS: Record<CheckoutStepId, ComponentType> = {
  billing: BillingStep,
  shipping: ShippingStep,
  payment: PaymentStep,
  finish: FinishStep,
};

function StepTabs({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  return (
    <div role="tablist" aria-label="Checkout steps" className="grid grid-cols-1 gap-1.5 md:grid-cols-4">
      {CHECKOUT_STEPS.map((step, index) => {
        const done = index < active;
        const stateClass = done ? "border-ds-success bg-ds-success/10 text-ds-success" : index === active ? "border-ds-hairline bg-ds-canvas-parchment/50 text-ds-ink" : "border-ds-hairline text-ds-ink";
        return (
          <button
            key={step.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            className={`flex cursor-pointer items-center justify-center gap-2.5 rounded border border-dashed px-4 py-2.5 ${stateClass}`}
            onClick={() => onSelect(index)}
          >
            <Icon name={step.icon} className="size-6" />
            <span className="block text-[15px] leading-normal font-semibold">{step.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function OrderItems() {
  return (
    <>
      {CHECKOUT_ITEMS.map((item) => (
        <div key={item.id} className="mb-5 flex items-center gap-5 last:mb-0">
          <Thumb src={productImageSrc("checkout", item.name)} name={item.name} className="me-1.25 w-10.5 rounded" />
          <div>
            <p className="mb-1.25 leading-normal font-semibold text-ds-ink">
              <a href={`#${ECOMMERCE_ROUTES.productDetails}`} className="hover:text-ds-primary">{item.name}</a>
            </p>
            <p className="leading-normal text-ds-ink-muted-48">{`${item.quantity} x ${formatUsd(item.unitPrice).replace(".00", "")}`}</p>
          </div>
          <h5 className="ms-auto font-ds-secondary text-sm leading-normal font-medium text-ds-ink">{formatUsd(item.unitPrice * item.quantity).replace(".00", "")}</h5>
        </div>
      ))}
      <hr className="my-3.25 border-ds-hairline" />
    </>
  );
}

export default function CheckoutScreen() {
  const [active, setActive] = useState(0);
  const step = CHECKOUT_STEPS[active];
  const StepBody = STEP_COMPONENTS[step.id];
  const isFirst = active === 0;
  const isLast = active === CHECKOUT_STEPS.length - 1;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <StepTabs active={active} onSelect={setActive} />
          <div className="pt-5">
            <StepBody />
          </div>
          <div className="mt-6 flex items-center justify-between">
            <ToneButton tone="primary" icon="tabler:arrow-left" disabled={isFirst} onClick={() => setActive(active - 1)} className={isFirst ? "opacity-50" : ""}>
              Back
            </ToneButton>
            <ToneButton tone="primary" iconEnd="tabler:arrow-right" disabled={isLast} onClick={() => setActive(active + 1)} className={isLast ? "opacity-50" : ""}>
              Next
            </ToneButton>
          </div>
        </Card>
      </div>
      <div className="flex flex-col gap-5">
        <SummaryCard
          title="Order Summary"
          badge={<ToneBadge tone="success" className="font-semibold">{CHECKOUT_SUMMARY.itemsBadge}</ToneBadge>}
          top={<OrderItems />}
          rows={[
            { label: "Subtotal:", value: CHECKOUT_SUMMARY.subtotal },
            { label: "Discount:", value: CHECKOUT_SUMMARY.discount, tone: "danger" },
            { label: "Tax collected:", value: CHECKOUT_SUMMARY.tax },
            { label: "Shipping:", value: CHECKOUT_SUMMARY.shipping },
          ]}
          total={CHECKOUT_SUMMARY.total}
          compact
        />
        <Card>
          <p className="leading-normal text-ds-ink-muted-48">
            🎉 Congratulations! You’ve earned <strong className="font-bold text-ds-success">{`${CHECKOUT_SUMMARY.bonusPoints} bonus points`}</strong>!
          </p>
        </Card>
      </div>
    </div>
  );
}
