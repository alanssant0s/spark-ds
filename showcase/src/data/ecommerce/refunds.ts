import type { CountStat, Person, Tone } from "./types";
import type { PaymentBrand } from "./orders";

export type RefundStatus = "Pending" | "Approved" | "Rejected" | "Refunded";

export type RefundRow = {
  id: string;
  orderCode: string;
  product: string;
  sku: string;
  customer: Person;
  reason: string;
  paymentBrand: PaymentBrand;
  paymentLabel: string;
  amount: number;
  status: RefundStatus;
  requested: string;
  processed: string;
};

export const REFUND_STATUS_TONE: Record<RefundStatus, Tone> = {
  Pending: "warning",
  Approved: "success",
  Rejected: "danger",
  Refunded: "secondary",
};

export const REFUND_STATS: CountStat[] = [
  { id: "total", label: "Total Refund Requests", value: "2,310", delta: "+5.42%", deltaTone: "primary", icon: "tabler:credit-card-refund", iconTone: "primary" },
  { id: "approved", label: "Approved Refunds", value: "1,560", delta: "+3.18%", deltaTone: "success", icon: "tabler:check", iconTone: "success" },
  { id: "pending", label: "Pending Refunds", value: "430", delta: "-1.09%", deltaTone: "warning", icon: "tabler:alarm-snooze", iconTone: "warning" },
  { id: "rejected", label: "Rejected Refunds", value: "210", delta: "-0.62%", deltaTone: "danger", icon: "tabler:x", iconTone: "danger" },
  { id: "full", label: "Fully Refunded", value: "110", delta: "+2.41%", deltaTone: "info", icon: "tabler:bolt", iconTone: "info" },
];

export const REFUNDS: RefundRow[] = [
  { id: "rf-1", orderCode: "#INV-10423", product: "Ash Linen Armchair", sku: "NC-900", customer: { name: "Denis Neri", email: "denis.neri@shopmail.com" }, reason: "Damaged on arrival", paymentBrand: "visa", paymentLabel: "xxxx 7832", amount: 129.45, status: "Pending", requested: "08 Oct 2025", processed: "-" },
  { id: "rf-2", orderCode: "#INV-10407", product: "Navy Over-Ear Headphones", sku: "SW-PRO", customer: { name: "Katia Alves", email: "katia.alves@shopmail.com" }, reason: "Wrong size received", paymentBrand: "mastercard", paymentLabel: "xxxx 2294", amount: 79.99, status: "Approved", requested: "05 Oct 2025", processed: "06 Oct 2025" },
  { id: "rf-3", orderCode: "#INV-10388", product: "Slate Water Bottle", sku: "AC-4K", customer: { name: "Otto Leal", email: "otto.leal@shopmail.com" }, reason: "No longer needed", paymentBrand: "amex", paymentLabel: "xxxx 1145", amount: 249, status: "Refunded", requested: "30 Sep 2025", processed: "01 Oct 2025" },
  { id: "rf-4", orderCode: "#INV-10352", product: "Articulated Desk Lamp", sku: "BS-MINI", customer: { name: "Lia Duarte", email: "lia.duarte@shopmail.com" }, reason: "Product not as described", paymentBrand: "paypal", paymentLabel: "PayPal", amount: 59.99, status: "Rejected", requested: "25 Sep 2025", processed: "-" },
  { id: "rf-5", orderCode: "#INV-10341", product: "White Leather Sneaker", sku: "WM-450", customer: { name: "Caio Neri", email: "caio.neri@shopmail.com" }, reason: "Did not work as expected", paymentBrand: "visa", paymentLabel: "xxxx 9821", amount: 39, status: "Pending", requested: "22 Sep 2025", processed: "-" },
  { id: "rf-6", orderCode: "#INV-10322", product: "Ice Dial Steel Watch", sku: "CHR-550", customer: { name: "Hugo Duarte", email: "hugo.duarte@shopmail.com" }, reason: "Incorrect color delivered", paymentBrand: "amex", paymentLabel: "xxxx 6730", amount: 199, status: "Approved", requested: "20 Sep 2025", processed: "21 Sep 2025" },
  { id: "rf-7", orderCode: "#INV-10305", product: "Navy Flap Backpack", sku: "VC-201", customer: { name: "Gael Alves", email: "charlotte.d@shopmail.com" }, reason: "Missing accessories", paymentBrand: "mastercard", paymentLabel: "xxxx 8142", amount: 89.5, status: "Refunded", requested: "16 Sep 2025", processed: "18 Sep 2025" },
  { id: "rf-8", orderCode: "#INV-10293", product: "Matte Mirrorless Camera", sku: "GK-88", customer: { name: "Helena Pacheco", email: "helena.pacheco@shopmail.com" }, reason: "Keys not functioning", paymentBrand: "paypal", paymentLabel: "PayPal", amount: 119, status: "Rejected", requested: "12 Sep 2025", processed: "-" },
  { id: "rf-9", orderCode: "#INV-10275", product: "Compact Wireless Keyboard", sku: "FT-900", customer: { name: "Nicolas Alves", email: "nicolas.alves@shopmail.com" }, reason: "Did not sync with app", paymentBrand: "visa", paymentLabel: "xxxx 9082", amount: 49.99, status: "Pending", requested: "08 Sep 2025", processed: "-" },
  { id: "rf-10", orderCode: "#INV-10261", product: "Graphite Cylinder Speaker", sku: "LS-101", customer: { name: "Lara Alves", email: "lara.alves@shopmail.com" }, reason: "Package arrived late", paymentBrand: "mastercard", paymentLabel: "xxxx 3210", amount: 64.99, status: "Approved", requested: "05 Sep 2025", processed: "06 Sep 2025" },
];

export const REFUND_STATUS_FILTERS = ["Pending", "Approved", "Rejected", "Refunded"] as const;
