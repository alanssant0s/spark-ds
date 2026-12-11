import type { CountStat, DateTimeLabel, Person, Tone } from "./types";

export type PaymentStatus = "Paid" | "Pending" | "Failed";
export type OrderStatus = "Delivered" | "Processing" | "Cancelled" | "Shipped";
export type PaymentBrand = "visa" | "mastercard" | "paypal" | "stripe" | "amex" | "discover" | "unionpay" | "payoneer" | "wallet" | "bhim";

export type OrderRow = {
  id: string;
  code: string;
  placed: DateTimeLabel;
  customer: Person;
  amount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  paymentBrand: PaymentBrand;
  /** Texto do método: cartão mascarado ou e-mail da carteira. */
  paymentLabel: string;
};

export const PAYMENT_STATUS_TONE: Record<PaymentStatus, Tone> = {
  Paid: "success",
  Pending: "warning",
  Failed: "danger",
};

export const ORDER_STATUS_TONE: Record<OrderStatus, Tone> = {
  Delivered: "success",
  Processing: "warning",
  Cancelled: "danger",
  Shipped: "info",
};

export const ORDER_STATS: CountStat[] = [
  { id: "completed", label: "Completed Orders", value: "93.70k", delta: "+3.34%", deltaTone: "success", icon: "tabler:check", iconTone: "success" },
  { id: "pending", label: "Pending Orders", value: "557", delta: "-1.12%", deltaTone: "danger", icon: "tabler:hourglass", iconTone: "warning" },
  { id: "canceled", label: "Canceled Orders", value: "269", delta: "-0.75%", deltaTone: "danger", icon: "tabler:x", iconTone: "danger" },
  { id: "new", label: "New Orders", value: "9.30k", delta: "+4.22%", deltaTone: "success", icon: "tabler:shopping-cart", iconTone: "info" },
  { id: "returned", label: "Returned Orders", value: "8,741", delta: "+0.56%", deltaTone: "success", icon: "tabler:refresh", iconTone: "primary" },
];

export const ORDERS: OrderRow[] = [
  { id: "o-1", code: "#WB20100", placed: { date: "9 May, 2025", time: "10:10 AM" }, customer: { name: "Denis Neri", email: "denis.neri@shopmail.com" }, amount: 129.45, paymentStatus: "Paid", orderStatus: "Delivered", paymentBrand: "visa", paymentLabel: "xxxx 7832" },
  { id: "o-2", code: "#WB20101", placed: { date: "7 May, 2025", time: "11:45 AM" }, customer: { name: "Yasmin Moura", email: "yasmin.moura@marketplace.com" }, amount: 87, paymentStatus: "Pending", orderStatus: "Processing", paymentBrand: "mastercard", paymentLabel: "xxxx 5487" },
  { id: "o-3", code: "#WB20102", placed: { date: "26 Apr, 2025", time: "1:20 PM" }, customer: { name: "Eli Moura", email: "eli.moura@ecomsite.com" }, amount: 59.9, paymentStatus: "Failed", orderStatus: "Cancelled", paymentBrand: "paypal", paymentLabel: "xxx@email.com" },
  { id: "o-4", code: "#WB20103", placed: { date: "27 Apr, 2025", time: "3:30 PM" }, customer: { name: "Elisa Alves", email: "elisa.alves@onlineshop.com" }, amount: 215.2, paymentStatus: "Paid", orderStatus: "Shipped", paymentBrand: "stripe", paymentLabel: "xxxx 9901" },
  { id: "o-5", code: "#WB20104", placed: { date: "28 Apr, 2025", time: "9:55 AM" }, customer: { name: "Cora Neri", email: "cora.neri@shopzone.com" }, amount: 345.75, paymentStatus: "Paid", orderStatus: "Delivered", paymentBrand: "amex", paymentLabel: "xxxx 4678" },
  { id: "o-6", code: "#WB30100", placed: { date: "20 Apr, 2025", time: "2:30 PM" }, customer: { name: "Lia Duarte", email: "lia.duarte@storemail.com" }, amount: 199.99, paymentStatus: "Paid", orderStatus: "Delivered", paymentBrand: "discover", paymentLabel: "xxxx 1234" },
  { id: "o-7", code: "#WB30101", placed: { date: "21 Apr, 2025", time: "9:15 AM" }, customer: { name: "Iara Neri", email: "iara.neri@buynow.com" }, amount: 75.5, paymentStatus: "Pending", orderStatus: "Processing", paymentBrand: "unionpay", paymentLabel: "xxxx 9876" },
  { id: "o-8", code: "#WB30102", placed: { date: "22 Apr, 2025", time: "4:45 PM" }, customer: { name: "Iara Duarte", email: "iara.duarte@shopsite.com" }, amount: 45.25, paymentStatus: "Failed", orderStatus: "Cancelled", paymentBrand: "payoneer", paymentLabel: "xxx@email.com" },
  { id: "o-9", code: "#WB30103", placed: { date: "10 May, 2025", time: "11:00 AM" }, customer: { name: "Noa Duarte", email: "noa.duarte@webstore.com" }, amount: 299, paymentStatus: "Paid", orderStatus: "Shipped", paymentBrand: "wallet", paymentLabel: "xxx@google" },
  { id: "o-10", code: "#WB30104", placed: { date: "24 Apr, 2025", time: "8:20 AM" }, customer: { name: "Levi Neri", email: "levi.neri@marketzone.com" }, amount: 420.8, paymentStatus: "Paid", orderStatus: "Delivered", paymentBrand: "bhim", paymentLabel: "xxxx@upi" },
];

export const ORDER_DELIVERY_FILTERS = ["Processing", "Shipped", "Delivered", "Cancelled"] as const;
export const ORDER_PAYMENT_FILTERS = ["Paid", "Pending", "Failed", "Refunded"] as const;
export const ORDER_DATE_RANGES = ["Today", "Last 7 Days", "Last 30 Days", "This Year"] as const;

export type OrderLine = {
  id: string;
  name: string;
  seller: string;
  price: number;
  quantity: number;
};

export type OrderTimelineStep = {
  id: string;
  title: string;
  description: string;
  agent: string;
  /** Rótulo à esquerda do trilho; ausente no passo "Pending Delivery". */
  when?: string;
  done: boolean;
};

export const ORDER_DETAIL = {
  code: "#WB20100",
  placedLabel: "24 Apr, 2025 10:10 AM",
  paymentStatus: "Paid" as PaymentStatus,
  orderStatus: "Shipped" as OrderStatus,
  lines: [
    { id: "ol-1", name: "Ash Linen Armchair", seller: "Atelier Norte", price: 79.99, quantity: 2 },
    { id: "ol-2", name: "Navy Over-Ear Headphones", seller: "Workshop 14", price: 199, quantity: 1 },
    { id: "ol-3", name: "Slate Water Bottle", seller: "Low Table", price: 49.5, quantity: 3 },
  ] satisfies OrderLine[],
  summary: [
    { label: "Subtotal", value: "$507.48" },
    { label: "Tax (10%)", value: "$50.75" },
    { label: "Discount (5%)", value: "- $25.37", tone: "danger" as Tone },
    { label: "Shipping Fee", value: "$10.00" },
  ],
  grandTotal: "$543.86",
  trackingNo: "TRK123456789",
  timeline: [
    { id: "t-1", title: "Pending Delivery", description: "The package is out for delivery and will reach you shortly.", agent: "By Delivery Agent", when: "", done: false },
    { id: "t-2", title: "Out for Delivery", description: "Courier picked up the package for final delivery.", agent: "By Local Courier", when: "Today, 9:00 AM", done: true },
    { id: "t-3", title: "Arrived at Local Hub", description: "Courier picked up the package for final delivery.", agent: "By Sorting Facility", when: "Yesterday, 3:15 PM", done: true },
    { id: "t-4", title: "Departed Transit Facility", description: "Package left the main transit facility and is en route to the local hub.", agent: "By Central Logistics", when: "Monday, 6:00 PM", done: true },
    { id: "t-5", title: "Arrived at Transit Facility", description: "Package arrived at the central distribution hub for processing.", agent: "By Transit Center", when: "Monday, 8:00 AM", done: true },
    { id: "t-6", title: "Dispatched from Warehouse", description: "Package was picked up and dispatched by carrier from warehouse.", agent: "By Fulfillment Center", when: "Last Saturday, 2:00 PM", done: true },
    { id: "t-7", title: "Order Confirmed", description: "The order was successfully placed and is now being processed.", agent: "By Order System", when: "Last Friday, 5:00 PM", done: true },
  ] satisfies OrderTimelineStep[],
  customer: {
    name: "Breno Alves",
    since: "Since 2020",
    email: "sophia@designhub.com",
    phone: "+44 7911 123456",
    location: "London, UK",
  },
  shipping: {
    name: "Rui Farias",
    badge: "Primary Address",
    address: "1234 Elm Street, Apt 567, Springfield, IL 62704, United States",
    phone: "(123) 456-7890",
    email: "rui.farias@example.com",
    instructions: "Please leave the package at the front door if no one is home. Call upon arrival.",
  },
  billing: {
    name: "Rui Farias",
    badge: "Billing Details",
    address: "5678 Oak Avenue, Suite 101, Chicago, IL 60611, United States",
    cardLabel: "Mastercard Ending in 4242",
    expiry: "Expiry: 08/26",
    paidLabel: "Paid",
  },
};

export const ORDER_FORM_PRODUCTS = ["iPhone 15 Pro", "MacBook Air M3", "iPad Pro 13″ (M4)", "Apple Watch Ultra 2", "AirPods Pro (2nd Gen)"] as const;
export const ORDER_FORM_PAYMENT_METHODS = ["Visa", "Mastercard", "PayPal", "Cash on Delivery"] as const;
export const ORDER_FORM_ORDER_STATUSES = ["Ordered", "Processing", "Delivered", "Cancelled", "Returned"] as const;
export const ORDER_FORM_PAYMENT_STATUSES = ["Paid", "Pending", "Failed"] as const;
