import { PAYMENT_BRAND_LABEL, type PaymentBrand, type PaymentMethod } from "@/data/finance/payment";

/** Último dígito fictício para registros criados pelo formulário (que não pede o número do cartão). */
const PLACEHOLDER_LAST4 = "0000";

const GENERIC_LABELS: Record<string, PaymentBrand> = {
  "Credit Card": "visa",
  "Debit Card": "mastercard",
  Cash: "bank",
};

const NUMBERLESS: readonly PaymentBrand[] = ["paypal", "bank"];

/** Converte o texto escolhido no formulário em `PaymentMethod`. */
export function paymentFromLabel(label: string | undefined): PaymentMethod {
  const byBrand = (Object.keys(PAYMENT_BRAND_LABEL) as PaymentBrand[]).find((brand) => PAYMENT_BRAND_LABEL[brand] === label);
  const brand = byBrand ?? GENERIC_LABELS[label ?? ""] ?? "visa";
  return NUMBERLESS.includes(brand) ? { brand } : { brand, last4: PLACEHOLDER_LAST4 };
}
