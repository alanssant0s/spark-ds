import type { Delta, Tone } from "./types";

export const FINANCE_NOTICE = {
  lead: "Dear Miguel Alves -",
  message:
    "We kindly encourage you to review your recent transactions and financial commitments to ensure that your account is in good standing.",
  action: "Action Now",
};

export const BALANCE = {
  total: "$76,852.36",
  /** Mesmo comprimento do total, usado quando o saldo é ocultado. */
  hiddenMask: "$•••••••••",
  cardAmount: "$59,258.25",
  cardNumber: "**** **** **** 3698",
};

export const BALANCE_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "add", label: "Add Funds" },
  { id: "withdraw", label: "Withdraw Funds" },
  { id: "history", label: "Transaction History" },
  { id: "freeze", label: "Freeze Account", danger: true },
];

export type FinanceKpi = {
  id: string;
  label: string;
  value: string;
  icon: string;
  tone: Tone;
  delta: Delta;
  series: number[];
};

export const FINANCE_KPIS: FinanceKpi[] = [
  { id: "income", label: "Total Income", value: "$51.68k", icon: "solar:leaf-bold-duotone", tone: "success", delta: { direction: "up", value: "8.72%" }, series: [25, 28, 32, 38, 43, 55, 60, 48, 42, 51, 35] },
  { id: "expenses", label: "Total Expenses", value: "$24.03k", icon: "solar:wallet-money-bold-duotone", tone: "info", delta: { direction: "down", value: "3.28%" }, series: [10, 18, 25, 28, 35, 50, 48, 43, 20, 31, 15] },
  { id: "investments", label: "Investments", value: "$48.21k", icon: "solar:chart-2-bold-duotone", tone: "warning", delta: { direction: "down", value: "5.69%" }, series: [10, 14, 18, 22, 26, 30, 20, 10, 5, 25, 35] },
  { id: "savings", label: "Savings", value: "$11.65k", icon: "solar:hand-money-bold", tone: "secondary", delta: { direction: "up", value: "10.58%" }, series: [45, 38, 36, 22, 32, 36, 45, 55, 50, 42, 25] },
];

export type OverviewTotal = { id: string; label: string; value: string; icon: string; tone: Tone };

export const OVERVIEW_TOTALS: OverviewTotal[] = [
  { id: "revenue", label: "Revenue", value: "$29.56k", icon: "tabler:square-rounded-arrow-down", tone: "success" },
  { id: "expenses", label: "Expenses", value: "$15.08k", icon: "tabler:square-rounded-arrow-up", tone: "danger" },
  { id: "investment", label: "Investment", value: "$3.67k", icon: "tabler:chart-infographic", tone: "dark" },
  { id: "savings", label: "Savings", value: "$6.72k", icon: "tabler:pig", tone: "dark" },
];

export const OVERVIEW_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "refresh", label: "Refresh Data" },
  { id: "analytics", label: "View Analytics" },
  { id: "filter", label: "Filter Report" },
  { id: "export", label: "Export Data" },
];

export const TRANSFER_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "add", label: "Add Recipient" },
  { id: "recent", label: "Recent Transfers" },
  { id: "export", label: "Export Transfers" },
  { id: "remove", label: "Remove All", danger: true },
];

export const RECIPIENTS: string[] = ["Alexa Newsome", "Shelly Dorey", "Fredrick Arnett", "Maya Neri", "Adam M"];

export const SEND_FROM_OPTIONS: { value: string; label: string }[] = [
  { value: "visa", label: "Visa •••• 3698" },
  { value: "mastercard", label: "Mastercard •••• 1425" },
  { value: "paypal", label: "PayPal Wallet" },
];

export const CURRENCY_OPTIONS: { value: string; label: string }[] = [
  { value: "usd", label: "$ USD — US Dollar" },
  { value: "eur", label: "€ EUR — Euro" },
  { value: "gbp", label: "£ GBP — British Pound" },
  { value: "inr", label: "₹ INR — Indian Rupee" },
];

export type TransactionStatus = "Success" | "Pending" | "Failed" | "Processing";
export type PaymentBrand = "visa" | "mastercard" | "paypal" | "stripe" | "unionpay";

export type TransactionRow = {
  id: string;
  party: string;
  description: string;
  amount: string;
  direction: "credit" | "debit";
  date: string;
  time: string;
  payment: PaymentBrand;
  /** Final do cartão ou nome do meio de pagamento. */
  paymentLabel: string;
  status: TransactionStatus;
};

export const TRANSACTIONS: TransactionRow[] = [
  { id: "#TX901", party: "Rui Neri", description: "Subscription Renewal", amount: "USD $299.00", direction: "credit", date: "22 Nov,25", time: "08:24 am", payment: "visa", paymentLabel: "*4321", status: "Success" },
  { id: "#TX900", party: "Nara Duarte", description: "Refund Processed", amount: "-USD $150.50", direction: "debit", date: "21 Nov,25", time: "07:40 pm", payment: "mastercard", paymentLabel: "*9333", status: "Pending" },
  { id: "#TX899", party: "WavePay", description: "Wallet Top-Up", amount: "USD $620.00", direction: "credit", date: "21 Nov,25", time: "03:12 pm", payment: "paypal", paymentLabel: "PayPal", status: "Success" },
  { id: "#TX898", party: "Iara Neri", description: "Service Charge", amount: "-USD $19.99", direction: "debit", date: "20 Nov,25", time: "11:09 am", payment: "stripe", paymentLabel: "Stripe", status: "Failed" },
  { id: "#TX897", party: "Caio Leal", description: "Invoice #2112", amount: "EUR €420.72", direction: "credit", date: "18 Nov,25", time: "09:51 pm", payment: "mastercard", paymentLabel: "*2112", status: "Success" },
  { id: "#TX896", party: "StorePay", description: "Point of Sale Payment", amount: "-GBP £15.00", direction: "debit", date: "17 Nov,25", time: "02:10 pm", payment: "unionpay", paymentLabel: "*5510", status: "Success" },
  { id: "#TX895", party: "Dora Pacheco", description: "Personal Transfer", amount: "USD $250.00", direction: "credit", date: "16 Nov,25", time: "07:48 am", payment: "visa", paymentLabel: "*0244", status: "Success" },
  { id: "#TX894", party: "Ivo Leal", description: "ATM Withdrawal", amount: "-USD $180.00", direction: "debit", date: "15 Nov,25", time: "04:33 pm", payment: "mastercard", paymentLabel: "*7780", status: "Processing" },
  { id: "#TX893", party: "Gael Leal", description: "Online Purchase", amount: "-USD $65.49", direction: "debit", date: "14 Nov,24", time: "02:09 pm", payment: "stripe", paymentLabel: "Stripe", status: "Success" },
  { id: "#TX892", party: "Utility Co.", description: "Electricity Bill", amount: "-GBP £72.10", direction: "debit", date: "12 Nov,24", time: "09:30 am", payment: "visa", paymentLabel: "*1188", status: "Success" },
  { id: "#TX891", party: "Vitor Duarte", description: "Loan EMI Payment", amount: "-USD $320.00", direction: "debit", date: "11 Nov,24", time: "04:55 pm", payment: "mastercard", paymentLabel: "*9982", status: "Success" },
  { id: "#TX890", party: "Google Services", description: "Cloud Subscription", amount: "-USD $12.99", direction: "debit", date: "10 Nov,24", time: "08:12 am", payment: "stripe", paymentLabel: "Stripe", status: "Pending" },
  { id: "#TX889", party: "Ursula Pacheco", description: "Client Invoice #2455", amount: "USD $980.00", direction: "credit", date: "09 Nov,24", time: "11:21 am", payment: "paypal", paymentLabel: "PayPal", status: "Success" },
];

/** Contrapartes sem foto no original (mostram só a inicial). */
export const BUSINESS_PARTIES: ReadonlySet<string> = new Set(["WavePay", "StorePay", "Utility Co.", "Google Services"]);

export const TRANSACTION_STATUS_OPTIONS: TransactionStatus[] = ["Success", "Pending", "Failed", "Processing"];
export const TRANSACTION_PAGE_SIZES: number[] = [5, 8, 10, 15, 20];
export const DEFAULT_TRANSACTION_PAGE_SIZE = 8;

export type Goal = { id: string; title: string; target: string; icon: string; tone: Tone };

export const GOALS: Goal[] = [
  { id: "car", title: "New Car", target: "$25,000", icon: "solar:bus-bold-duotone", tone: "primary" },
  { id: "trip", title: "Vacation Trip", target: "$7500", icon: "solar:globus-bold-duotone", tone: "secondary" },
  { id: "education", title: "Education", target: "$15,200", icon: "solar:square-academic-cap-2-bold-duotone", tone: "warning" },
  { id: "home", title: "New Home", target: "$120,000", icon: "solar:home-2-bold-duotone", tone: "danger" },
  { id: "fund", title: "Emergency Fund", target: "$10,000", icon: "solar:banknote-2-bold-duotone", tone: "info" },
];
