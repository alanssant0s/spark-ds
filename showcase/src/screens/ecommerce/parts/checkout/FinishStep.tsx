import { CHECKOUT_FINISH } from "@/data/ecommerce/checkout";
import { ECOMMERCE_ROUTES, goTo } from "../../lib/navigate";
import { IconBadge } from "../IconBadge";
import { ToneButton } from "../ToneButton";

export function FinishStep() {
  const finish = CHECKOUT_FINISH;
  return (
    <div className="flex flex-col items-center gap-6 py-4 text-center">
      <IconBadge icon="tabler:check" tone="success" className="size-16" />
      <div>
        <p className="text-ds-caption text-ds-ink-muted-48">{finish.orderLabel}</p>
        <h3 className="mt-1 font-ds-text text-xl font-semibold text-ds-ink">{finish.headline}</h3>
      </div>
      <ToneButton tone="primary" icon="tabler:truck">Track Order</ToneButton>
      <div className="grid w-full grid-cols-1 gap-4 text-start md:grid-cols-2">
        <div className="rounded-ds-sm border border-ds-hairline p-4">
          <h4 className="mb-2 font-semibold text-ds-ink">Delivery Address</h4>
          {finish.deliveryAddress.map((line) => (
            <p key={line} className="text-ds-caption text-ds-ink-muted-80">{line}</p>
          ))}
          <p className="text-ds-caption text-ds-ink-muted-80">P: {finish.deliveryPhone}</p>
        </div>
        <div className="rounded-ds-sm border border-ds-hairline p-4">
          <h4 className="mb-2 font-semibold text-ds-ink">Payment Info</h4>
          <p className="text-ds-caption text-ds-ink-muted-80">{finish.payment}</p>
        </div>
      </div>
      <div className="flex gap-3">
        <ToneButton tone="light" icon="tabler:download">Download Invoice</ToneButton>
        <ToneButton tone="primary" onClick={() => goTo(ECOMMERCE_ROUTES.productsGrid)}>Continue Shopping</ToneButton>
      </div>
      <div className="w-full rounded-ds-sm bg-ds-success-soft p-4 text-start">
        <p className="font-semibold text-ds-success">{finish.promoTitle}</p>
        <p className="mt-1 text-ds-caption text-ds-ink-muted-80">{finish.promoText}</p>
        <div className="mt-3 flex items-center gap-3">
          <code className="rounded-ds-sm border border-dashed border-ds-success px-3 py-1.5 font-semibold text-ds-ink">{finish.promoCode}</code>
          <ToneButton tone="success" size="sm" icon="tabler:copy">Copy Code</ToneButton>
        </div>
      </div>
    </div>
  );
}
