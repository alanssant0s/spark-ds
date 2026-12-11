import { useState } from "react";
import { Switch, Text } from "@ds";
import { BILLING_OPTIONS, PRICING_PLANS, type BillingCycle } from "@/data/pages/pricing";
import { PlanCard } from "./parts/PlanCard";

const [MONTHLY, YEARLY] = BILLING_OPTIONS;

export default function PricingScreen() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const yearly = cycle === "yearly";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-center gap-3">
        <Text variant="body-strong" tone={yearly ? "muted-48" : "ink"}>
          {MONTHLY.label}
        </Text>
        <Switch
          checked={yearly}
          onCheckedChange={(next) => setCycle(next ? "yearly" : "monthly")}
          aria-label="Billing cycle: switch to yearly"
        />
        <Text variant="body-strong" tone={yearly ? "ink" : "muted-48"}>
          {YEARLY.label}
        </Text>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} cycle={cycle} />
        ))}
      </div>
    </div>
  );
}
