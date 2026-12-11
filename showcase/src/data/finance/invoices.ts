export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Draft";

export type InvoiceListRow = {
  id: string;
  /** ISO de data (sem hora). */
  issuedOn: string;
  dueOn: string;
  client: { name: string; email: string };
  purchase: string;
  /** Valor em USD. */
  amount: number;
  status: InvoiceStatus;
};

export const INVOICE_STATUSES: readonly InvoiceStatus[] = ["Paid", "Pending", "Overdue", "Draft"];

export const INVOICE_ROWS: InvoiceListRow[] = [
  { id: "#INS-0120010", issuedOn: "2025-02-02", dueOn: "2025-02-10", client: { name: "Iris Duarte", email: "emily@startupwave.io" }, purchase: "Spark DS license", amount: 999.0, status: "Paid" },
  { id: "#INS-0120009", issuedOn: "2025-02-05", dueOn: "2025-02-12", client: { name: "Theo Neri", email: "michael@dundermifflin.com" }, purchase: "CRM Dashboard - Regular License", amount: 249.0, status: "Pending" },
  { id: "#INS-0120008", issuedOn: "2025-01-10", dueOn: "2025-01-15", client: { name: "Beto Neri", email: "samantha@alphatech.com" }, purchase: "Landing Page - Agency Pack", amount: 349.0, status: "Overdue" },
  { id: "#INS-0120007", issuedOn: "2025-03-01", dueOn: "2025-03-05", client: { name: "Tais Duarte", email: "jonathan@zenflow.io" }, purchase: "Task Manager - SaaS Version", amount: 799.0, status: "Draft" },
  { id: "#INS-0120006", issuedOn: "2025-03-10", dueOn: "2025-03-15", client: { name: "Paulo Pacheco", email: "carlos@themeverse.com" }, purchase: "Admin Panel - Developer License", amount: 1199.0, status: "Paid" },
  { id: "#INS-0120005", issuedOn: "2025-03-20", dueOn: "2025-03-25", client: { name: "Fabio Leal", email: "lisa@digitize.io" }, purchase: "Analytics Suite - Enterprise", amount: 1499.0, status: "Pending" },
  { id: "#INS-0120004", issuedOn: "2025-04-01", dueOn: "2025-04-07", client: { name: "Hugo Neri", email: "ryan@bizsol.com" }, purchase: "Sales App - Regular License", amount: 499.0, status: "Draft" },
  { id: "#INS-0120003", issuedOn: "2025-04-08", dueOn: "2025-04-12", client: { name: "Katia Moura", email: "nina@creativelabs.io" }, purchase: "Marketing Kit - Extended License", amount: 899.0, status: "Paid" },
  { id: "#INS-0120002", issuedOn: "2025-04-10", dueOn: "2025-04-14", client: { name: "Dora Duarte", email: "oliver@nextgenapps.com" }, purchase: "Mobile Kit - Standard Plan", amount: 599.0, status: "Pending" },
  { id: "#INS-0120001", issuedOn: "2025-04-15", dueOn: "2025-04-20", client: { name: "Eli Leal", email: "sophia@pixelhub.io" }, purchase: "UI Kit - Commercial License", amount: 749.0, status: "Overdue" },
];
