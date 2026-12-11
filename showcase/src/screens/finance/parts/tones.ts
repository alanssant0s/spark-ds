import type { ApiKeyStatus } from "@/data/finance/api-keys";
import type { BankStatus, CardStatus } from "@/data/finance/banks";
import type { CouponStatus, CouponType } from "@/data/finance/coupons";
import type { DiscountStatus, DiscountType } from "@/data/finance/discounts";
import type { CategoryStatus } from "@/data/finance/expense-categories";
import type { ExpenseStatus } from "@/data/finance/expenses";
import type { GiftCardStatus, GiftCardType } from "@/data/finance/gift-cards";
import type { IncomeStatus } from "@/data/finance/income";
import type { InvoiceStatus } from "@/data/finance/invoices";
import type { TransactionStatus, TransactionType } from "@/data/finance/transactions";
import type { FinanceTone } from "./ToneBadge";

/** Mapas status/tipo → tom, compartilhados entre as telas da família. */

export const EXPENSE_STATUS_TONE: Record<ExpenseStatus, FinanceTone> = {
  Approved: "success",
  Pending: "warning",
  Rejected: "danger",
  Reimbursed: "success",
};

export const CATEGORY_STATUS_TONE: Record<CategoryStatus, FinanceTone> = {
  Active: "success",
  Inactive: "warning",
};

export const INCOME_STATUS_TONE: Record<IncomeStatus, FinanceTone> = {
  Received: "success",
  Pending: "warning",
  Failed: "danger",
  Refunded: "danger",
};

export const TRANSACTION_TYPE_TONE: Record<TransactionType, FinanceTone> = {
  Credit: "success",
  Debit: "danger",
  Refund: "info",
  Adjustment: "secondary",
};

export const TRANSACTION_STATUS_TONE: Record<TransactionStatus, FinanceTone> = {
  Completed: "success",
  Pending: "warning",
  Failed: "danger",
  Refunded: "danger",
  Adjusted: "info",
};

export const INVOICE_STATUS_TONE: Record<InvoiceStatus, FinanceTone> = {
  Paid: "success",
  Pending: "warning",
  Overdue: "danger",
  Draft: "info",
};

export const BANK_STATUS_TONE: Record<BankStatus, FinanceTone> = {
  Active: "success",
  Inactive: "warning",
};

export const CARD_STATUS_TONE: Record<CardStatus, FinanceTone> = {
  Active: "success",
  Inactive: "warning",
  Expired: "danger",
};

export const COUPON_TYPE_TONE: Record<CouponType, FinanceTone> = {
  Percentage: "primary",
  Fixed: "secondary",
  "Free Shipping": "info",
};

export const COUPON_STATUS_TONE: Record<CouponStatus, FinanceTone> = {
  Active: "success",
  Upcoming: "warning",
  Expired: "danger",
  Disabled: "neutral",
};

export const GIFT_CARD_TYPE_TONE: Record<GiftCardType, FinanceTone> = {
  Digital: "primary",
  Physical: "secondary",
};

export const GIFT_CARD_STATUS_TONE: Record<GiftCardStatus, FinanceTone> = {
  Active: "success",
  Redeemed: "neutral",
  Pending: "warning",
  Expired: "danger",
};

export const DISCOUNT_TYPE_TONE: Record<DiscountType, FinanceTone> = {
  Percentage: "primary",
  Flat: "success",
  BOGO: "info",
};

export const DISCOUNT_STATUS_TONE: Record<DiscountStatus, FinanceTone> = {
  Active: "success",
  Scheduled: "warning",
  Expired: "danger",
  Disabled: "neutral",
};

export const API_KEY_STATUS_TONE: Record<ApiKeyStatus, FinanceTone> = {
  Active: "success",
  Pending: "warning",
  Revoked: "danger",
  Suspended: "danger",
  Trial: "info",
  Expired: "secondary",
};
