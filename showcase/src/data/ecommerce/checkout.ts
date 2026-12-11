export type CheckoutStepId = "billing" | "shipping" | "payment" | "finish";

export type CheckoutStep = {
  id: CheckoutStepId;
  label: string;
  icon: string;
};

export const CHECKOUT_STEPS: CheckoutStep[] = [
  { id: "billing", label: "Billing Info", icon: "tabler:user-circle" },
  { id: "shipping", label: "Shipping Info", icon: "tabler:truck" },
  { id: "payment", label: "Payment Info", icon: "tabler:credit-card" },
  { id: "finish", label: "Finish", icon: "tabler:checks" },
];

export type SavedAddress = {
  id: string;
  label: string;
  name: string;
  lines: string[];
  phone: string;
};

export const SAVED_ADDRESSES: SavedAddress[] = [
  { id: "home", label: "Home", name: "Pia Neri", lines: ["2418 Maple Street, Apt 12B", "Brooklyn, NY 11215"], phone: "(917) 432-7784" },
  { id: "office", label: "Office", name: "Davi Alves", lines: ["500 Howard Street, Floor 8", "San Francisco, CA 94105"], phone: "(415) 392-6400" },
];

export const SHIPPING_METHODS = [
  { id: "standard", title: "Standard Delivery - FREE", description: "Estimated 5-7 days shipping (Duties and tax may be due upon delivery)" },
  { id: "fast", title: "Fast Delivery - $25", description: "Estimated 1-2 days shipping (Duties and tax may be due upon delivery)" },
] as const;

export type PaymentMethodId = "paypal" | "card" | "payoneer" | "cod";

export const PAYMENT_METHODS: { id: PaymentMethodId; title: string; description: string; icon: string }[] = [
  { id: "paypal", title: "Pay with Paypal", description: "You will be redirected to PayPal website to complete your purchase securely.", icon: "tabler:brand-paypal" },
  { id: "card", title: "Credit / Debit Card", description: "Safe money transfer using your bank account. We support Mastercard, Visa, Discover and Stripe.", icon: "tabler:credit-card" },
  { id: "payoneer", title: "Pay with Payoneer", description: "You will be redirected to Payoneer website to complete your purchase securely.", icon: "tabler:building-bank" },
  { id: "cod", title: "Cash on Delivery", description: "Pay with cash when your order is delivered.", icon: "tabler:cash" },
];

export const CHECKOUT_ITEMS = [
  { id: "ci-1", name: "Apple MacBook Air M3 13”", quantity: 1, unitPrice: 1199 },
  { id: "ci-2", name: "White Leather Sneaker", quantity: 1, unitPrice: 349 },
  { id: "ci-3", name: "Navy Flap Backpack", quantity: 1, unitPrice: 399 },
] as const;

export const CHECKOUT_SUMMARY = {
  itemsBadge: "03 Items",
  subtotal: "$1,947.00",
  discount: "- $120.00",
  tax: "$65.85",
  shipping: "Free",
  total: "$1,892.85",
  bonusPoints: 239,
} as const;

export const CHECKOUT_FINISH = {
  orderLabel: "Order #234000",
  headline: "Thank you for your order!",
  deliveryAddress: ["Davi Alves", "500 Howard Street, Floor 8", "San Francisco, CA 94105"],
  deliveryPhone: "(415) 392-6400",
  payment: "Credit card: xxxx xxxx xxxx 8521",
  promoTitle: "🎁 Great News! You’ve unlocked 25% off your next order!",
  promoText: "Apply the code below at checkout or find it anytime in your account.",
  promoCode: "SAVE25NOW",
} as const;
