import type { PaymentMethod } from "./payment";

export type ExpenseStatus = "Approved" | "Pending" | "Rejected" | "Reimbursed";

export type ExpenseRow = {
  id: string;
  title: string;
  category: string;
  payment: PaymentMethod;
  amount: number;
  status: ExpenseStatus;
  /** ISO local, sem fuso. */
  occurredAt: string;
  addedBy: string;
};

export const EXPENSE_CATEGORIES: readonly string[] = [
  "Office Supplies",
  "Travel",
  "Meals",
  "Entertainment",
  "Equipment",
  "Utilities",
  "Maintenance",
];

export const EXPENSE_STATUSES: readonly ExpenseStatus[] = ["Approved", "Pending", "Rejected", "Reimbursed"];

export const EXPENSE_ROWS: ExpenseRow[] = [
  { id: "#EXP-1023", title: "Office Stationery", category: "Office Supplies", payment: { brand: "mastercard", last4: "4421" }, amount: 248.5, status: "Approved", occurredAt: "2025-10-02T09:45:00", addedBy: "Denis Pacheco" },
  { id: "#EXP-1024", title: "Flight to New York", category: "Travel", payment: { brand: "visa", last4: "6783" }, amount: 820.0, status: "Pending", occurredAt: "2025-10-04T14:10:00", addedBy: "Caio Farias" },
  { id: "#EXP-1025", title: "Team Dinner", category: "Meals", payment: { brand: "paypal" }, amount: 185.75, status: "Approved", occurredAt: "2025-10-03T20:00:00", addedBy: "Breno Neri" },
  { id: "#EXP-1026", title: "Printer Repair & Service", category: "Maintenance", payment: { brand: "amex", last4: "9124" }, amount: 96.2, status: "Rejected", occurredAt: "2025-10-01T15:40:00", addedBy: "Dora Pacheco" },
  { id: "#EXP-1027", title: "Software Subscription", category: "Utilities", payment: { brand: "mastercard", last4: "2217" }, amount: 59.99, status: "Reimbursed", occurredAt: "2025-09-30T11:20:00", addedBy: "Iara Pacheco" },
  { id: "#EXP-1028", title: "Office Coffee Machine", category: "Equipment", payment: { brand: "visa", last4: "3328" }, amount: 342.6, status: "Pending", occurredAt: "2025-09-28T09:05:00", addedBy: "Rui Leal" },
  { id: "#EXP-1029", title: "Office Internet Bill", category: "Utilities", payment: { brand: "visa", last4: "5454" }, amount: 129.0, status: "Approved", occurredAt: "2025-09-27T13:25:00", addedBy: "Nara Moura" },
  { id: "#EXP-1030", title: "Client Entertainment", category: "Entertainment", payment: { brand: "mastercard", last4: "9128" }, amount: 298.4, status: "Pending", occurredAt: "2025-09-25T19:55:00", addedBy: "Fran Leal" },
  { id: "#EXP-1031", title: "Conference Registration", category: "Training & Events", payment: { brand: "amex", last4: "7742" }, amount: 560.0, status: "Approved", occurredAt: "2025-09-24T09:20:00", addedBy: "Lia Duarte" },
  { id: "#EXP-1032", title: "Office Furniture Purchase", category: "Equipment", payment: { brand: "visa", last4: "2398" }, amount: 1125.0, status: "Reimbursed", occurredAt: "2025-09-22T16:50:00", addedBy: "Vitor Neri" },
  { id: "#EXP-1033", title: "Taxi Fare - Client Visit", category: "Travel", payment: { brand: "paypal" }, amount: 42.5, status: "Rejected", occurredAt: "2025-09-20T17:35:00", addedBy: "Enzo Neri" },
];
