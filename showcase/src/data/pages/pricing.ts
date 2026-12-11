/** Dados da página `pages-pricing`. */

export type BillingCycle = "monthly" | "yearly";

export type PlanTone = "outline" | "primary" | "dark" | "outline-dark";

export type PlanFeature = {
  label: string;
  included: boolean;
};

export type PricingPlan = {
  id: string;
  name: string;
  tagline: string;
  /** Preço mensal em dólares; `null` = sob consulta. */
  monthlyPrice: number | null;
  /** Texto exibido no lugar do preço quando `monthlyPrice` é `null`. */
  customPriceLabel?: string;
  monthlyBillingNote: string;
  yearlyBillingNote: string;
  usageNote: string;
  features: PlanFeature[];
  cta: string;
  tone: PlanTone;
};

/** Meses cobrados em um ano no plano anual (2 meses grátis). */
export const YEARLY_BILLED_MONTHS = 10;

export const BILLING_OPTIONS: readonly { value: BillingCycle; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Plan",
    tagline: "Best for freelancers and personal use",
    monthlyPrice: 9,
    monthlyBillingNote: "Billed monthly",
    yearlyBillingNote: "Billed yearly",
    usageNote: "1 project included",
    features: [
      { label: "1 active project", included: true },
      { label: "Access to all components", included: true },
      { label: "Email support", included: true },
      { label: "No team collaboration", included: false },
      { label: "No SaaS rights", included: false },
    ],
    cta: "Choose Starter",
    tone: "outline",
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "Ideal for small teams and startups",
    monthlyPrice: 29,
    monthlyBillingNote: "Billed monthly",
    yearlyBillingNote: "Billed yearly",
    usageNote: "Up to 5 projects",
    features: [
      { label: "5 active projects", included: true },
      { label: "Component + plugin access", included: true },
      { label: "Team collaboration", included: true },
      { label: "Priority email support", included: true },
      { label: "No resale rights", included: false },
    ],
    cta: "Choose Professional",
    tone: "primary",
  },
  {
    id: "business",
    name: "Business",
    tagline: "For agencies and large teams",
    monthlyPrice: 79,
    monthlyBillingNote: "Billed monthly",
    yearlyBillingNote: "Billed yearly",
    usageNote: "Unlimited projects",
    features: [
      { label: "Unlimited projects", included: true },
      { label: "SaaS & client projects allowed", included: true },
      { label: "All premium components", included: true },
      { label: "Priority support", included: true },
      { label: "Team management tools", included: true },
    ],
    cta: "Choose Business",
    tone: "dark",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Custom plan for enterprises & high-scale use",
    monthlyPrice: null,
    customPriceLabel: "Contact Us",
    monthlyBillingNote: "Custom monthly billing",
    yearlyBillingNote: "Custom yearly billing",
    usageNote: "Based on usage & team size",
    features: [
      { label: "Unlimited users & usage", included: true },
      { label: "White-label license", included: true },
      { label: "Custom integrations", included: true },
      { label: "SLA + NDA agreements", included: true },
      { label: "Dedicated manager & support", included: true },
    ],
    cta: "Contact Sales",
    tone: "outline-dark",
  },
];
