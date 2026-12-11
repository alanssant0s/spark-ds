export type ApiKeyStatus = "Active" | "Pending" | "Revoked" | "Suspended" | "Trial" | "Expired";
export type RegionCode = "US" | "UK" | "IN" | "DE" | "AU" | "CA" | "FR";

export type ApiKeyRow = {
  id: string;
  name: string;
  createdBy: string;
  /** Chave de exemplo (fictícia). */
  key: string;
  status: ApiKeyStatus;
  used: number;
  limit: number;
  /** ISO de data (sem hora). */
  createdOn: string;
  expiresOn: string;
  region: RegionCode;
};

export const API_KEY_STATUSES: readonly ApiKeyStatus[] = ["Active", "Pending", "Revoked", "Suspended", "Expired"];

export const REGION_OPTIONS: ReadonlyArray<{ value: RegionCode; label: string }> = [
  { value: "US", label: "USA" },
  { value: "UK", label: "UK" },
  { value: "IN", label: "India" },
  { value: "DE", label: "Germany" },
  { value: "AU", label: "Australia" },
  { value: "CA", label: "Canada" },
];

export const API_KEY_ROWS: ApiKeyRow[] = [
  { id: "e4A7Fc98z120XYz776abc90MNZ", name: "APINexus", createdBy: "Mark Reynolds", key: "e4A7Fc98z120XYz776abc90MNZ", status: "Pending", used: 245, limit: 1000, createdOn: "2025-01-10", expiresOn: "2025-11-15", region: "DE" },
  { id: "9BcD456Xy78LmN0zPQR12sA3Z", name: "DataPulse", createdBy: "Enzo Neri", key: "9BcD456Xy78LmN0zPQR12sA3Z", status: "Revoked", used: 847, limit: 1000, createdOn: "2025-03-05", expiresOn: "2025-08-20", region: "UK" },
  { id: "ZZ99xC8K23Fm10TyPLqZa17d", name: "AuthKit", createdBy: "Luiz Pacheco", key: "ZZ99xC8K23Fm10TyPLqZa17d", status: "Active", used: 105, limit: 700, createdOn: "2025-04-22", expiresOn: "2025-12-31", region: "IN" },
  { id: "XY91kLpB42Ga98WxRTzEe55n", name: "APIxEdge", createdBy: "Nina Leal", key: "XY91kLpB42Ga98WxRTzEe55n", status: "Pending", used: 0, limit: 500, createdOn: "2025-04-10", expiresOn: "2025-10-10", region: "US" },
  { id: "BB22zWqT65Op90VxMLaRt18c", name: "DataLinker", createdBy: "Lia Farias", key: "BB22zWqT65Op90VxMLaRt18c", status: "Suspended", used: 369, limit: 1000, createdOn: "2025-03-15", expiresOn: "2025-09-15", region: "DE" },
  { id: "RM19yUlP75Kl44YvNJdHg09s", name: "WebhookMate", createdBy: "Denis Moura", key: "RM19yUlP75Kl44YvNJdHg09s", status: "Active", used: 459, limit: 600, createdOn: "2025-01-01", expiresOn: "2025-12-31", region: "UK" },
  { id: "AA47qBcJ61Tr77WpKKzTy39k", name: "DevPortal", createdBy: "Pia Pacheco", key: "AA47qBcJ61Tr77WpKKzTy39k", status: "Trial", used: 0, limit: 100, createdOn: "2025-02-01", expiresOn: "2025-05-01", region: "AU" },
  { id: "ZP83mXcD28Uv11MtYYoXx03b", name: "NotifyX", createdBy: "Lara Leal", key: "ZP83mXcD28Uv11MtYYoXx03b", status: "Active", used: 3584, limit: 5000, createdOn: "2025-04-01", expiresOn: "2026-01-01", region: "CA" },
  { id: "LK35yTrF82Lo99UiSSpPr47x", name: "TokenVault", createdBy: "Elisa Leal", key: "LK35yTrF82Lo99UiSSpPr47x", status: "Expired", used: 958, limit: 1000, createdOn: "2024-07-15", expiresOn: "2025-01-15", region: "FR" },
  { id: "DW64aUvQ11Gh32PpDDjWw72t", name: "StreamAPI", createdBy: "Lia Moura", key: "DW64aUvQ11Gh32PpDDjWw72t", status: "Active", used: 78, limit: 100, createdOn: "2025-03-05", expiresOn: "2025-12-05", region: "IN" },
];
