import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "apps-invoice-list": { load: () => import("./InvoiceListScreen") },
  "apps-invoice-details": { load: () => import("./InvoiceDetailsScreen") },
  "apps-invoice-create": { load: () => import("./InvoiceCreateScreen") },
  "apps-finance-expenses": { load: () => import("./ExpensesScreen") },
  "apps-finance-expense-category": { load: () => import("./ExpenseCategoryScreen") },
  "apps-finance-income": { load: () => import("./IncomeScreen") },
  "apps-finance-transactions": { load: () => import("./TransactionsScreen") },
  "apps-finance-banks-cards": { load: () => import("./BanksCardsScreen") },
  "apps-promo-coupons": { load: () => import("./CouponsScreen") },
  "apps-promo-gift-cards": { load: () => import("./GiftCardsScreen") },
  "apps-promo-discounts": { load: () => import("./DiscountsScreen") },
  "apps-api-keys": { load: () => import("./ApiKeysScreen") },
  "apps-manage": { load: () => import("./ManageAppsScreen") },
};
