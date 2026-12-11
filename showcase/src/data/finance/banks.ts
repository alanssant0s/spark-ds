import type { PaymentBrand } from "./payment";

export type BankStatus = "Active" | "Inactive";
export type CardStatus = "Active" | "Inactive" | "Expired";
export type BankTone = "primary" | "info" | "danger";

export type BankAccount = {
  id: string;
  name: string;
  balance: number;
  holder: string;
  accountNumber: string;
  accountType: string;
  branch: string;
  status: BankStatus;
  tone: BankTone;
};

export type BankCard = {
  id: string;
  brand: PaymentBrand;
  last4: string;
  /** Validade no formato MM/AA. */
  expiry: string;
  holder: string;
  status: CardStatus;
};

export const BANK_ACCOUNTS: BankAccount[] = [
  { id: "bank-chase", name: "Chase Bank", balance: 12875.61, holder: "Rui Farias", accountNumber: "1234 5678 2045", accountType: "Checking", branch: "New York Downtown", status: "Active", tone: "primary" },
  { id: "bank-boa", name: "Bank of America", balance: 9432.18, holder: "Iris Moura", accountNumber: "9876 5432 1089", accountType: "Savings", branch: "Los Angeles Central", status: "Inactive", tone: "info" },
  { id: "bank-wells", name: "Wells Fargo", balance: 18210.42, holder: "Maya Alves", accountNumber: "4455 2299 6574", accountType: "Business", branch: "Chicago West Loop", status: "Active", tone: "danger" },
];

export const BANK_CARDS: BankCard[] = [
  { id: "card-visa", brand: "visa", last4: "3294", expiry: "08/28", holder: "Denis Pacheco", status: "Active" },
  { id: "card-mastercard", brand: "mastercard", last4: "7841", expiry: "12/26", holder: "Estela Alves", status: "Active" },
  { id: "card-amex", brand: "amex", last4: "4428", expiry: "03/27", holder: "Miguel Moura", status: "Inactive" },
  { id: "card-discover", brand: "discover", last4: "9812", expiry: "11/24", holder: "Ursula Duarte", status: "Expired" },
];

export const BANK_ACCOUNT_TYPES: readonly string[] = ["Checking", "Savings", "Business"];
export const CARD_TYPES: readonly string[] = ["Credit Card", "Debit Card", "Prepaid Card"];
