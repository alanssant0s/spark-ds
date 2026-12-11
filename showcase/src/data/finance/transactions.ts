import type { PaymentMethod } from "./payment";

export type TransactionType = "Credit" | "Debit" | "Refund" | "Adjustment";
export type TransactionStatus = "Completed" | "Pending" | "Failed" | "Refunded" | "Adjusted";

export type TransactionRow = {
  id: string;
  description: string;
  type: TransactionType;
  payment: PaymentMethod;
  /** Com sinal: créditos positivos, débitos negativos. */
  amount: number;
  balance: number;
  status: TransactionStatus;
  /** ISO local, sem fuso. */
  occurredAt: string;
  processedBy: string;
};

export const TRANSACTION_TYPES: readonly TransactionType[] = ["Credit", "Debit", "Refund", "Adjustment"];

export const TRANSACTION_STATUSES: readonly TransactionStatus[] = ["Completed", "Pending", "Failed", "Refunded"];

export const TRANSACTION_ROWS: TransactionRow[] = [
  { id: "#TRX-2001", description: "Product Sale - Online Store", type: "Credit", payment: { brand: "mastercard", last4: "5623" }, amount: 450.0, balance: 5240.0, status: "Completed", occurredAt: "2025-10-10T13:20:00", processedBy: "Lia Duarte" },
  { id: "#TRX-2002", description: "Office Supplies Purchase", type: "Debit", payment: { brand: "visa", last4: "9381" }, amount: -120.0, balance: 5120.0, status: "Pending", occurredAt: "2025-10-09T16:10:00", processedBy: "Breno Neri" },
  { id: "#TRX-2003", description: "Refund – Order #7845 (Return)", type: "Refund", payment: { brand: "paypal" }, amount: 89.99, balance: 5209.99, status: "Completed", occurredAt: "2025-10-08T14:45:00", processedBy: "Denis Moura" },
  { id: "#TRX-2004", description: "Balance Adjustment (Manual)", type: "Adjustment", payment: { brand: "amex", last4: "3478" }, amount: 150.0, balance: 5359.99, status: "Adjusted", occurredAt: "2025-10-07T11:10:00", processedBy: "Fran Leal" },
  { id: "#TRX-2005", description: "Subscription Renewal Attempt", type: "Debit", payment: { brand: "mastercard", last4: "4412" }, amount: -49.99, balance: 5310.0, status: "Failed", occurredAt: "2025-10-06T08:35:00", processedBy: "Otto Leal" },
  { id: "#TRX-2006", description: "Client Payment – Project Alpha", type: "Credit", payment: { brand: "visa", last4: "8890" }, amount: 2000.0, balance: 7310.0, status: "Completed", occurredAt: "2025-10-05T17:00:00", processedBy: "Denis Pacheco" },
  { id: "#TRX-2007", description: "Software Subscription Payment", type: "Debit", payment: { brand: "visa", last4: "2311" }, amount: -120.0, balance: 7190.0, status: "Pending", occurredAt: "2025-10-04T09:15:00", processedBy: "Wanda Duarte" },
  { id: "#TRX-2008", description: "Freelance Payment – UI Design Project", type: "Credit", payment: { brand: "mastercard", last4: "7654" }, amount: 1500.0, balance: 8690.0, status: "Completed", occurredAt: "2025-10-03T16:25:00", processedBy: "Denis Neri" },
  { id: "#TRX-2009", description: "Monthly Internet Bill", type: "Debit", payment: { brand: "visa", last4: "5582" }, amount: -80.0, balance: 8610.0, status: "Pending", occurredAt: "2025-10-02T13:10:00", processedBy: "Nara Moura" },
  { id: "#TRX-2010", description: "Refund – Cancelled Workshop Ticket", type: "Refund", payment: { brand: "paypal" }, amount: 120.0, balance: 8730.0, status: "Completed", occurredAt: "2025-10-01T15:35:00", processedBy: "Otto Leal" },
  { id: "#TRX-2011", description: "Bank Service Fee Reversal", type: "Adjustment", payment: { brand: "amex", last4: "9012" }, amount: 30.0, balance: 8760.0, status: "Adjusted", occurredAt: "2025-09-30T10:25:00", processedBy: "Denis Moura" },
  { id: "#TRX-2012", description: "Travel Expense – Client Meeting", type: "Debit", payment: { brand: "mastercard", last4: "5534" }, amount: -260.0, balance: 8500.0, status: "Completed", occurredAt: "2025-09-29T18:40:00", processedBy: "Wanda Duarte" },
];
