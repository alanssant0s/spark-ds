/** Bandeiras e meios de pagamento exibidos nas tabelas financeiras. */
export type PaymentBrand = "visa" | "mastercard" | "amex" | "discover" | "paypal" | "bank";

export type PaymentMethod = {
  brand: PaymentBrand;
  /** Quatro últimos dígitos do cartão; ausente em PayPal e transferência. */
  last4?: string;
};

export const PAYMENT_BRAND_LABEL: Record<PaymentBrand, string> = {
  visa: "Visa",
  mastercard: "MasterCard",
  amex: "American Express",
  discover: "Discover",
  paypal: "PayPal",
  bank: "Bank Transfer",
};
