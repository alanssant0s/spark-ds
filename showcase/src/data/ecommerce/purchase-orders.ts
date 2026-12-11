import type { Tone } from "./types";

export type PurchasePayment = "Paid" | "Pending" | "Unpaid" | "Overdue";
export type PurchaseOrderStatus =
  | "Received"
  | "Processing"
  | "Partially Received"
  | "Completed"
  | "Pending Delivery"
  | "Cancelled"
  | "In Progress"
  | "Awaiting Shipment"
  | "Awaiting Delivery";

export type PurchaseOrderRow = {
  id: string;
  poNumber: string;
  supplier: string;
  supplierEmail: string;
  items: number;
  orderDate: { date: string; time: string };
  /** Data de entrega e o estado ("Expected" / "Delivered"). */
  delivery: { date: string; state: "Expected" | "Delivered" };
  total: number;
  payment: PurchasePayment;
  status: PurchaseOrderStatus;
};

export const PURCHASE_PAYMENT_TONE: Record<PurchasePayment, Tone> = {
  Paid: "success",
  Pending: "warning",
  Unpaid: "danger",
  Overdue: "danger",
};

export const PURCHASE_STATUS_TONE: Record<PurchaseOrderStatus, Tone> = {
  Received: "primary",
  Processing: "info",
  "Partially Received": "warning",
  Completed: "success",
  "Pending Delivery": "warning",
  Cancelled: "danger",
  "In Progress": "info",
  "Awaiting Shipment": "secondary",
  "Awaiting Delivery": "info",
};

export const PURCHASE_PAYMENT_FILTERS = ["Paid", "Pending", "Unpaid", "Overdue"] as const;
export const PURCHASE_STATUS_FILTERS = ["Completed", "Processing", "Partially Received", "Pending Delivery", "Awaiting Delivery", "Awaiting Shipment", "Cancelled", "In Progress"] as const;

export const PURCHASE_ORDERS: PurchaseOrderRow[] = [
  { id: "po-1", poNumber: "PO-2025-0148", supplier: "TechVision Supplies", supplierEmail: "techvision@email.com", items: 12, orderDate: { date: "05 Oct, 2025", time: "09:15 AM" }, delivery: { date: "10 Oct, 2025", state: "Expected" }, total: 3480, payment: "Paid", status: "Received" },
  { id: "po-2", poNumber: "PO-2025-0149", supplier: "Global Stationers", supplierEmail: "orders@globalstationers.com", items: 8, orderDate: { date: "06 Oct, 2025", time: "02:45 PM" }, delivery: { date: "12 Oct, 2025", state: "Expected" }, total: 1260, payment: "Pending", status: "Processing" },
  { id: "po-3", poNumber: "PO-2025-0150", supplier: "NextGen Components", supplierEmail: "support@nextgen.com", items: 25, orderDate: { date: "02 Oct, 2025", time: "11:05 AM" }, delivery: { date: "09 Oct, 2025", state: "Expected" }, total: 7920, payment: "Paid", status: "Partially Received" },
  { id: "po-4", poNumber: "PO-2025-0151", supplier: "EcoHome Essentials", supplierEmail: "contact@ecohome.com", items: 5, orderDate: { date: "04 Oct, 2025", time: "03:30 PM" }, delivery: { date: "09 Oct, 2025", state: "Delivered" }, total: 980, payment: "Unpaid", status: "Completed" },
  { id: "po-5", poNumber: "PO-2025-0152", supplier: "BrightLine Textiles", supplierEmail: "info@brightline.com", items: 16, orderDate: { date: "07 Oct, 2025", time: "08:20 AM" }, delivery: { date: "14 Oct, 2025", state: "Expected" }, total: 4250, payment: "Paid", status: "Pending Delivery" },
  { id: "po-6", poNumber: "PO-2025-0153", supplier: "Urban Office Supplies", supplierEmail: "sales@urbanoffice.com", items: 9, orderDate: { date: "03 Oct, 2025", time: "01:10 PM" }, delivery: { date: "07 Oct, 2025", state: "Delivered" }, total: 2340, payment: "Overdue", status: "Cancelled" },
  { id: "po-7", poNumber: "PO-2025-0154", supplier: "Northway Electronics", supplierEmail: "contact@northway.com", items: 14, orderDate: { date: "08 Oct, 2025", time: "10:00 AM" }, delivery: { date: "15 Oct, 2025", state: "Expected" }, total: 5610, payment: "Pending", status: "In Progress" },
  { id: "po-8", poNumber: "PO-2025-0155", supplier: "Apex Industrial Tools", supplierEmail: "sales@apextools.com", items: 20, orderDate: { date: "01 Oct, 2025", time: "04:30 PM" }, delivery: { date: "06 Oct, 2025", state: "Delivered" }, total: 9875, payment: "Paid", status: "Completed" },
  { id: "po-9", poNumber: "PO-2025-0156", supplier: "GreenLeaf Packaging", supplierEmail: "hello@greenleafpack.com", items: 7, orderDate: { date: "09 Oct, 2025", time: "11:50 AM" }, delivery: { date: "15 Oct, 2025", state: "Expected" }, total: 2120, payment: "Pending", status: "Awaiting Shipment" },
  { id: "po-10", poNumber: "PO-2025-0157", supplier: "BlueSky Furnishings", supplierEmail: "orders@bluesky.com", items: 10, orderDate: { date: "06 Oct, 2025", time: "09:40 AM" }, delivery: { date: "11 Oct, 2025", state: "Expected" }, total: 3950, payment: "Paid", status: "Awaiting Delivery" },
  { id: "po-11", poNumber: "PO-2025-0158", supplier: "PrimeTech Hardware", supplierEmail: "info@primetech.com", items: 18, orderDate: { date: "05 Oct, 2025", time: "05:25 PM" }, delivery: { date: "13 Oct, 2025", state: "Expected" }, total: 6730, payment: "Overdue", status: "Cancelled" },
];
