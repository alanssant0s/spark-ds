import { cn } from "@ds";
import { Icon } from "@/components/Icon";
import { YEARLY_BILLED_MONTHS, type BillingCycle, type PlanTone, type PricingPlan } from "@/data/pages/pricing";

export type PlanCardProps = {
  plan: PricingPlan;
  cycle: BillingCycle;
};

type PlanStyles = {
  card: string;
  title: string;
  muted: string;
  feature: string;
  button: string;
};

const PLAN_STYLES: Record<PlanTone, PlanStyles> = {
  outline: {
    card: "bg-ds-canvas",
    title: "text-ds-ink",
    muted: "text-ds-ink-muted-48",
    feature: "text-ds-ink",
    button: "border border-ds-primary text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
  },
  primary: {
    card: "bg-ds-primary",
    title: "text-ds-on-primary",
    muted: "text-ds-on-primary/50",
    feature: "text-ds-on-primary",
    button: "bg-ds-canvas text-ds-ink hover:text-ds-primary",
  },
  dark: {
    card: "bg-ds-canvas",
    title: "text-ds-ink",
    muted: "text-ds-ink-muted-48",
    feature: "text-ds-ink",
    button: "bg-ds-ink text-ds-on-dark hover:opacity-90",
  },
  "outline-dark": {
    card: "bg-ds-canvas",
    title: "text-ds-ink",
    muted: "text-ds-ink-muted-48",
    feature: "text-ds-ink",
    button: "border border-ds-ink text-ds-ink hover:bg-ds-ink hover:text-ds-on-dark",
  },
};

/** Preço exibido no ciclo escolhido (anual = meses cobrados no ano, inteiro). */
function priceFor(plan: PricingPlan, cycle: BillingCycle): string {
  if (plan.monthlyPrice === null) return plan.customPriceLabel ?? "";
  const amount = cycle === "yearly" ? plan.monthlyPrice * YEARLY_BILLED_MONTHS : plan.monthlyPrice;
  return `$${amount}`;
}

export function PlanCard({ plan, cycle }: PlanCardProps) {
  const styles = PLAN_STYLES[plan.tone];
  const billingNote = cycle === "yearly" ? plan.yearlyBillingNote : plan.monthlyBillingNote;

  return (
    <section className={cn("flex h-full flex-col rounded-ds-md border border-ds-hairline shadow-ds-product", styles.card)}>
      <div className="flex-1 p-7.5 text-center">
        <h3 className={cn("mb-1.25 font-ds-text text-xl font-bold", styles.title)}>{plan.name}</h3>
        <p className={cn("font-ds-text text-ds-body", styles.muted)}>{plan.tagline}</p>
        <div className="my-7.5">
          <p className={cn("font-ds-text text-[40px] leading-tight font-bold", styles.title)}>{priceFor(plan, cycle)}</p>
          <small className={cn("block font-ds-text text-ds-caption", styles.muted)}>{billingNote}</small>
          <small className={cn("block font-ds-text text-ds-body", styles.muted)}>{plan.usageNote}</small>
        </div>
        <ul className="m-0 list-none space-y-2.5 p-0">
          {plan.features.map((feature) => (
            <li key={feature.label} className={cn("flex items-center gap-2.5 font-ds-text text-ds-body", styles.feature)}>
              <Icon
                name={feature.included ? "tabler:check" : "tabler:x"}
                className={cn("text-sm", feature.included ? "text-ds-success" : "text-ds-danger")}
              />
              {feature.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="px-15 pt-3.75 pb-7.5">
        <a
          href="#!"
          className={cn(
            "inline-flex w-full items-center justify-center rounded-full py-3 font-ds-text text-ds-body font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
            styles.button,
          )}
        >
          {plan.cta}
        </a>
      </div>
    </section>
  );
}
