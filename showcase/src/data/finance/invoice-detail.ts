export type InvoiceParty = {
  name: string;
  addressLines: string[];
  phone: string;
};

export type InvoiceLineItem = {
  title: string;
  subtitle: string;
  quantity: number;
  /** Preço unitário em USD. */
  unitPrice: number;
};

export type InvoiceDetail = {
  number: string;
  status: "Pending";
  from: InvoiceParty;
  to: InvoiceParty;
  /** ISO de data (sem hora). */
  issuedOn: string;
  dueOn: string;
  lines: InvoiceLineItem[];
  shippingLabel: string;
  discountPercent: number;
  taxPercent: number;
  /** Imposto em USD como impresso no Spark (não é recalculado). */
  taxAmount: number;
  noteIntro: string;
  noteEmail: string;
  thanks: string;
};

export const INVOICE_DETAIL: InvoiceDetail = {
  number: "INS-0120001",
  status: "Pending",
  from: { name: "Alina Thompson", addressLines: ["88 Crescent Ave,", "Boston, MA - 02125"], phone: "617-452-0099" },
  to: { name: "Tomas Duarte", addressLines: ["790 Westwood Blvd,", "Los Angeles, CA - 90024"], phone: "310-555-1022" },
  issuedOn: "2025-04-20",
  dueOn: "2025-05-05",
  lines: [
    { title: "Figma Design System", subtitle: "(Desktop & Mobile UI Kit)", quantity: 1, unitPrice: 350 },
    { title: "Node.js API Development", subtitle: "(User auth, dashboard APIs)", quantity: 12, unitPrice: 50 },
    { title: "Admin UI Setup", subtitle: "(Homepage, blog layout)", quantity: 1, unitPrice: 220 },
    { title: "Firebase Setup", subtitle: "(Hosting & config)", quantity: 1, unitPrice: 100 },
  ],
  shippingLabel: "Free",
  discountPercent: 5,
  taxPercent: 7,
  taxAmount: 84.42,
  noteIntro: "Please make payment within 10 days. For any billing inquiries, contact",
  noteEmail: "billing@alinadesignco.com",
  thanks: "Thank you for your business!",
};
