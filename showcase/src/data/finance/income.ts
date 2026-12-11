import type { PaymentMethod } from "./payment";

export type IncomeStatus = "Received" | "Pending" | "Failed" | "Refunded";

export type IncomeRow = {
  id: string;
  title: string;
  source: string;
  payment: PaymentMethod;
  amount: number;
  status: IncomeStatus;
  /** ISO local, sem fuso. */
  occurredAt: string;
  receivedBy: string;
};

export const INCOME_SOURCES: readonly string[] = ["Sales", "Services", "Consulting", "Investments", "Affiliate", "Other"];

export const INCOME_STATUSES: readonly IncomeStatus[] = ["Received", "Pending", "Failed", "Refunded"];

export const INCOME_ROWS: IncomeRow[] = [
  { id: "#INC-1001", title: "Website Development Payment", source: "Services", payment: { brand: "visa", last4: "3294" }, amount: 1250.0, status: "Received", occurredAt: "2025-10-03T11:00:00", receivedBy: "Nara Moura" },
  { id: "#INC-1002", title: "Consulting Fees (Q3)", source: "Consulting", payment: { brand: "mastercard", last4: "8712" }, amount: 780.0, status: "Pending", occurredAt: "2025-10-01T16:20:00", receivedBy: "Fran Leal" },
  { id: "#INC-1003", title: "E-commerce Sales Revenue", source: "Sales", payment: { brand: "mastercard", last4: "4511" }, amount: 2430.0, status: "Received", occurredAt: "2025-10-04T14:35:00", receivedBy: "Lia Duarte" },
  { id: "#INC-1004", title: "Affiliate Payout - September", source: "Affiliate", payment: { brand: "paypal" }, amount: 645.25, status: "Received", occurredAt: "2025-10-02T09:30:00", receivedBy: "Breno Neri" },
  { id: "#INC-1005", title: "Software License Renewal", source: "Services", payment: { brand: "visa", last4: "9987" }, amount: 1120.0, status: "Pending", occurredAt: "2025-09-29T13:15:00", receivedBy: "Vitor Neri" },
  { id: "#INC-1006", title: "Investment Dividend Q3", source: "Investments", payment: { brand: "bank" }, amount: 3950.5, status: "Received", occurredAt: "2025-09-27T10:00:00", receivedBy: "Dora Pacheco" },
  { id: "#INC-1007", title: "Advertising Revenue (Google Ads)", source: "Affiliate", payment: { brand: "paypal" }, amount: 870.75, status: "Received", occurredAt: "2025-09-25T20:10:00", receivedBy: "Iara Pacheco" },
  { id: "#INC-1008", title: "Monthly Retainer - Client A", source: "Consulting", payment: { brand: "mastercard", last4: "4732" }, amount: 2200.0, status: "Received", occurredAt: "2025-09-22T12:30:00", receivedBy: "Rui Leal" },
  { id: "#INC-1009", title: "Service Renewal - Hosting Plan", source: "Services", payment: { brand: "visa", last4: "2318" }, amount: 399.0, status: "Pending", occurredAt: "2025-09-20T16:05:00", receivedBy: "Enzo Neri" },
  { id: "#INC-1010", title: "Refund - Cancelled Subscription", source: "Other", payment: { brand: "amex", last4: "9812" }, amount: -125.0, status: "Refunded", occurredAt: "2025-09-18T17:45:00", receivedBy: "Bruno Moura" },
  { id: "#INC-1011", title: "Project Completion Payment - Client B", source: "Services", payment: { brand: "bank" }, amount: 3580.0, status: "Received", occurredAt: "2025-09-15T15:20:00", receivedBy: "Milo Duarte" },
  { id: "#INC-1012", title: "Royalty Income - October", source: "Other", payment: { brand: "mastercard", last4: "5454" }, amount: 940.0, status: "Received", occurredAt: "2025-09-12T11:55:00", receivedBy: "Kael Moura" },
];
