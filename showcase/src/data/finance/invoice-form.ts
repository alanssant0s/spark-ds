export type SelectChoice = { value: string; label: string };

export const CURRENCY_OPTIONS: SelectChoice[] = [
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "INR", label: "INR (₹)" },
  { value: "JPY", label: "JPY (¥)" },
  { value: "AUD", label: "AUD (A$)" },
  { value: "CAD", label: "CAD (C$)" },
  { value: "CNY", label: "CNY (¥)" },
];

export const PAYMENT_METHOD_OPTIONS: SelectChoice[] = [
  { value: "card", label: "Credit / Debit Card" },
  { value: "bank", label: "Bank Transfer" },
  { value: "paypal", label: "PayPal" },
  { value: "upi", label: "UPI (GPay)" },
  { value: "cash", label: "Cash" },
];

export const PHONE_CODE_OPTIONS: SelectChoice[] = [
  { value: "+1", label: "+1 (US)" },
  { value: "+44", label: "+44 (UK)" },
  { value: "+91", label: "+91 (IN)" },
  { value: "+61", label: "+61 (AU)" },
  { value: "+971", label: "+971 (UAE)" },
];

export const DEFAULT_PHONE_CODE = "+44";
