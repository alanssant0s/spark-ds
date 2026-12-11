import { EXPENSE_CATEGORIES } from "./expenses";
import { INCOME_SOURCES } from "./income";
import { BANK_ACCOUNT_TYPES, CARD_TYPES } from "./banks";
import { REGION_OPTIONS } from "./api-keys";
import { DISCOUNT_TYPE_OPTIONS } from "./discounts";
import { COUPON_TYPE_OPTIONS } from "./coupons";

export type FormOption = { value: string; label: string };

export type FormFieldKind = "text" | "number" | "email" | "password" | "date" | "datetime" | "textarea" | "select" | "checkbox";

export type FormFieldDef = {
  name: string;
  label: string;
  kind: FormFieldKind;
  placeholder?: string;
  required?: boolean;
  options?: readonly FormOption[];
  /** Ocupa as duas colunas do formulário. */
  full?: boolean;
  /** Mostra um botão "Generate" ao lado (chave de API). */
  generate?: boolean;
};

export type RecordFormDef = {
  id: string;
  title: string;
  submitLabel: string;
  fields: FormFieldDef[];
};

const labelled = (labels: readonly string[]): FormOption[] => labels.map((label) => ({ value: label, label }));

const PAYMENT_METHODS = labelled(["Credit Card", "Debit Card", "Cash", "PayPal", "Bank Transfer"]);

export const EXPENSE_FORM: RecordFormDef = {
  id: "expense-form",
  title: "Add New Expense",
  submitLabel: "Save Expense",
  fields: [
    { name: "title", label: "Expense Title", kind: "text", placeholder: "Enter expense title", required: true },
    { name: "amount", label: "Amount ($)", kind: "number", placeholder: "Enter amount", required: true },
    { name: "category", label: "Category", kind: "select", options: labelled([...EXPENSE_CATEGORIES, "Training & Events"]), required: true },
    { name: "payment", label: "Payment Method", kind: "select", options: PAYMENT_METHODS },
    { name: "status", label: "Status", kind: "select", options: labelled(["Pending", "Approved", "Rejected", "Reimbursed"]) },
    { name: "occurredAt", label: "Date & Time", kind: "datetime" },
    { name: "description", label: "Description", kind: "textarea", placeholder: "Optional notes or description", full: true },
  ],
};

export const CATEGORY_FORM: RecordFormDef = {
  id: "category-form",
  title: "Add Expense Category",
  submitLabel: "Save Category",
  fields: [
    { name: "name", label: "Category Name", kind: "text", placeholder: "Enter category name", required: true, full: true },
    { name: "description", label: "Description", kind: "textarea", placeholder: "Optional notes about this category", full: true },
    { name: "status", label: "Status", kind: "select", options: labelled(["Active", "Inactive"]), full: true },
  ],
};

export const INCOME_FORM: RecordFormDef = {
  id: "income-form",
  title: "Add New Income",
  submitLabel: "Save Income",
  fields: [
    { name: "title", label: "Income Title", kind: "text", placeholder: "Enter income title", required: true },
    { name: "amount", label: "Amount ($)", kind: "number", placeholder: "Enter amount", required: true },
    { name: "source", label: "Income Source", kind: "select", options: labelled(INCOME_SOURCES), required: true },
    { name: "payment", label: "Payment Type", kind: "select", options: labelled(["Credit Card", "Debit Card", "Cash", "Bank Transfer", "PayPal"]) },
    { name: "client", label: "Client Name", kind: "text", placeholder: "Enter client or company name" },
    { name: "status", label: "Status", kind: "select", options: labelled(["Received", "Pending", "Failed", "Refunded"]) },
    { name: "occurredAt", label: "Date & Time", kind: "datetime" },
    { name: "receivedBy", label: "Received By", kind: "text", placeholder: "Enter receiver name" },
    { name: "notes", label: "Notes", kind: "textarea", placeholder: "Optional remarks or description", full: true },
  ],
};

export const TRANSACTION_FORM: RecordFormDef = {
  id: "transaction-form",
  title: "Add New Transaction",
  submitLabel: "Save Transaction",
  fields: [
    { name: "type", label: "Transaction Type", kind: "select", options: labelled(["Credit", "Debit", "Refund", "Adjustment"]), required: true },
    { name: "payment", label: "Payment Method", kind: "select", options: labelled(["Visa", "MasterCard", "PayPal", "American Express", "Bank Transfer"]) },
    { name: "description", label: "Description", kind: "text", placeholder: "Enter transaction description", required: true, full: true },
    { name: "amount", label: "Amount ($)", kind: "number", placeholder: "0.00", required: true },
    { name: "status", label: "Status", kind: "select", options: labelled(["Completed", "Pending", "Failed", "Refunded"]) },
    { name: "occurredAt", label: "Date", kind: "datetime" },
    { name: "processedBy", label: "Processed By", kind: "text", placeholder: "Enter staff name" },
  ],
};

export const COUPON_FORM: RecordFormDef = {
  id: "coupon-form",
  title: "Add New Coupon",
  submitLabel: "Save Coupon",
  fields: [
    { name: "code", label: "Coupon Code", kind: "text", placeholder: "e.g., SAVE20", required: true },
    { name: "type", label: "Coupon Type", kind: "select", options: COUPON_TYPE_OPTIONS, required: true },
    { name: "value", label: "Discount Value", kind: "number", placeholder: "e.g., 20 or 50", required: true },
    { name: "minOrder", label: "Minimum Order Value", kind: "number", placeholder: "e.g., 100" },
    { name: "startsOn", label: "Start Date", kind: "date", required: true },
    { name: "endsOn", label: "End Date", kind: "date", required: true },
    { name: "usageLimit", label: "Usage Limit", kind: "number", placeholder: "e.g., 1000" },
    { name: "userLimit", label: "Per User Limit", kind: "number", placeholder: "e.g., 5" },
    { name: "description", label: "Description", kind: "textarea", placeholder: "Brief description of the offer", full: true },
    { name: "active", label: "Active", kind: "checkbox" },
    { name: "featured", label: "Featured Coupon", kind: "checkbox" },
  ],
};

export const GIFT_CARD_FORM: RecordFormDef = {
  id: "gift-card-form",
  title: "Add New Gift Card",
  submitLabel: "Save Gift Card",
  fields: [
    { name: "code", label: "Gift Card Code", kind: "text", placeholder: "e.g., GFT-A2025", required: true },
    { name: "type", label: "Type", kind: "select", options: labelled(["Digital", "Physical"]), required: true },
    { name: "value", label: "Gift Card Value ($)", kind: "number", placeholder: "e.g., 100", required: true },
    { name: "balance", label: "Initial Balance", kind: "number", placeholder: "e.g., 100" },
    { name: "recipientName", label: "Recipient Name", kind: "text", placeholder: "e.g., Rui Farias", required: true },
    { name: "recipientEmail", label: "Recipient Email", kind: "email", placeholder: "e.g., rui.farias@mail.com", required: true },
    { name: "message", label: "Personal Message", kind: "textarea", placeholder: "Write a short message to include with the gift card", full: true },
    { name: "issuedOn", label: "Issue Date", kind: "date", required: true },
    { name: "expiresOn", label: "Expiry Date", kind: "date", required: true },
    { name: "active", label: "Active", kind: "checkbox" },
    { name: "sendEmail", label: "Send via Email", kind: "checkbox" },
    { name: "physicalDelivery", label: "Physical Delivery", kind: "checkbox" },
  ],
};

export const DISCOUNT_FORM: RecordFormDef = {
  id: "discount-form",
  title: "Add New Discount",
  submitLabel: "Save Discount",
  fields: [
    { name: "name", label: "Discount Name", kind: "text", placeholder: "e.g., Summer Sale", required: true },
    { name: "code", label: "Discount Code", kind: "text", placeholder: "e.g., SUMMER25", required: true },
    { name: "type", label: "Discount Type", kind: "select", options: DISCOUNT_TYPE_OPTIONS, required: true },
    { name: "value", label: "Discount Value", kind: "number", placeholder: "e.g., 25 (for 25%) or 50 (for $50)", required: true },
    { name: "minPurchase", label: "Minimum Purchase ($)", kind: "number", placeholder: "e.g., 100" },
    { name: "maxDiscount", label: "Maximum Discount ($)", kind: "number", placeholder: "e.g., 300" },
    { name: "startsOn", label: "Start Date", kind: "date", required: true },
    { name: "endsOn", label: "End Date", kind: "date", required: true },
    { name: "description", label: "Description", kind: "textarea", placeholder: "Short description about this discount...", full: true },
    { name: "active", label: "Active", kind: "checkbox" },
    { name: "sendEmail", label: "Send via Email", kind: "checkbox" },
    { name: "physicalDelivery", label: "Physical Delivery", kind: "checkbox" },
  ],
};

export const API_KEY_FORM: RecordFormDef = {
  id: "api-key-form",
  title: "Add New API Key",
  submitLabel: "Add API Key",
  fields: [
    { name: "name", label: "Client Name", kind: "text", placeholder: "Enter client name", required: true },
    { name: "createdBy", label: "Created By", kind: "select", options: labelled(["Mark Reynolds", "Enzo Neri", "Luiz Pacheco", "Nina Leal"]), required: true },
    { name: "key", label: "API Key", kind: "text", placeholder: "Enter or generate API key", required: true, generate: true, full: true },
    { name: "status", label: "Status", kind: "select", options: labelled(["Active", "Pending", "Revoked", "Suspended", "Trial"]) },
    { name: "limit", label: "Usage Limit", kind: "number", placeholder: "e.g. 1000" },
    { name: "region", label: "Region", kind: "select", options: REGION_OPTIONS },
    { name: "createdOn", label: "Created On", kind: "date" },
    { name: "expiresOn", label: "Expires On", kind: "date" },
  ],
};

export const BANK_FORM: RecordFormDef = {
  id: "bank-form",
  title: "Add New Bank Account",
  submitLabel: "Save Bank",
  fields: [
    { name: "name", label: "Bank Name", kind: "text", placeholder: "Enter bank name", required: true },
    { name: "holder", label: "Account Holder", kind: "text", placeholder: "Enter account holder name", required: true },
    { name: "accountNumber", label: "Account Number", kind: "text", placeholder: "Enter account number", required: true },
    { name: "accountType", label: "Account Type", kind: "select", options: labelled(BANK_ACCOUNT_TYPES), required: true },
    { name: "branch", label: "Branch", kind: "text", placeholder: "Enter branch name" },
    { name: "balance", label: "Balance", kind: "number", placeholder: "Enter balance amount" },
    { name: "status", label: "Status", kind: "select", options: labelled(["Active", "Inactive"]) },
  ],
};

export const CARD_FORM: RecordFormDef = {
  id: "card-form",
  title: "Add New Card",
  submitLabel: "Save Card",
  fields: [
    { name: "holder", label: "Card Holder Name", kind: "text", placeholder: "Enter card holder name", required: true },
    { name: "number", label: "Card Number", kind: "text", placeholder: "XXXX XXXX XXXX XXXX", required: true },
    { name: "type", label: "Card Type", kind: "select", options: labelled(CARD_TYPES), required: true },
    { name: "expiry", label: "Expiry Date", kind: "text", placeholder: "MM/YY" },
    { name: "cvv", label: "CVV", kind: "password", placeholder: "***" },
    { name: "bank", label: "Bank Name", kind: "text", placeholder: "Enter bank name" },
    { name: "status", label: "Status", kind: "select", options: labelled(["Active", "Inactive"]) },
  ],
};
