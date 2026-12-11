import type { FinanceTone } from "./tone";

export type AmountKpi = {
  label: string;
  /** Valor em USD (inteiro). */
  amount: number;
  /** Nome Iconify (`tabler:wallet`). */
  icon: string;
  tone: FinanceTone;
};

export type CountKpi = {
  label: string;
  count: number;
  icon: string;
  tone: FinanceTone;
  /** Variação já formatada. */
  delta: string;
  deltaTone: FinanceTone;
};

export const EXPENSE_KPIS: AmountKpi[] = [
  { label: "Total Expenses", amount: 15240, icon: "tabler:wallet", tone: "primary" },
  { label: "Approved Expenses", amount: 10780, icon: "tabler:circle-check", tone: "success" },
  { label: "Pending Approval", amount: 2940, icon: "tabler:hourglass", tone: "warning" },
  { label: "Reimbursed", amount: 1520, icon: "tabler:refresh", tone: "info" },
];

export const INCOME_KPIS: AmountKpi[] = [
  { label: "Total Income", amount: 45280, icon: "tabler:currency-dollar", tone: "primary" },
  { label: "Received Income", amount: 38560, icon: "tabler:wallet", tone: "success" },
  { label: "Pending Payments", amount: 4860, icon: "tabler:hourglass", tone: "warning" },
  { label: "Refunded Income", amount: 1120, icon: "tabler:credit-card-refund", tone: "danger" },
];

export const TRANSACTION_KPIS: AmountKpi[] = [
  { label: "Total Income", amount: 56240, icon: "tabler:currency-dollar", tone: "primary" },
  { label: "Received Income", amount: 48920, icon: "tabler:wallet", tone: "success" },
  { label: "Pending Payments", amount: 6530, icon: "tabler:hourglass", tone: "warning" },
  { label: "Refunded Income", amount: 1790, icon: "tabler:credit-card-refund", tone: "danger" },
];

export const COUPON_KPIS: CountKpi[] = [
  { label: "Total Coupons", count: 1245, icon: "tabler:ticket", tone: "primary", delta: "+4.26%", deltaTone: "primary" },
  { label: "Active Coupons", count: 830, icon: "tabler:circle-check", tone: "success", delta: "+2.18%", deltaTone: "success" },
  { label: "Expired Coupons", count: 220, icon: "tabler:clock", tone: "danger", delta: "-1.64%", deltaTone: "danger" },
  { label: "Upcoming Coupons", count: 115, icon: "tabler:calendar-clock", tone: "warning", delta: "+0.93%", deltaTone: "warning" },
  { label: "Total Redemptions", count: 4980, icon: "tabler:users", tone: "info", delta: "+6.12%", deltaTone: "info" },
];
