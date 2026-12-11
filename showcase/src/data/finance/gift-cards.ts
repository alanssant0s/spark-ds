export type GiftCardType = "Digital" | "Physical";
export type GiftCardStatus = "Active" | "Redeemed" | "Pending" | "Expired";

export type GiftCardRow = {
  /** O Paces repete códigos em linhas diferentes, então a chave é separada. */
  id: string;
  code: string;
  recipient: { name: string; email: string };
  type: GiftCardType;
  /** Valor em USD. */
  value: number;
  balance: number;
  status: GiftCardStatus;
  /** ISO de data (sem hora). */
  issuedOn: string;
  expiresOn: string;
};

export const GIFT_CARD_STATUSES: readonly GiftCardStatus[] = ["Active", "Redeemed", "Expired", "Pending"];

export const GIFT_CARD_TYPES: readonly GiftCardType[] = ["Digital", "Physical"];

export const GIFT_CARD_ROWS: GiftCardRow[] = [
  { id: "gift-1", code: "GFT-A1001", recipient: { name: "Greta Alves", email: "greta.alves@mail.com" }, type: "Digital", value: 100.0, balance: 45.0, status: "Active", issuedOn: "2025-04-12", expiresOn: "2026-04-12" },
  { id: "gift-2", code: "GFT-A1002", recipient: { name: "Jonas Alves", email: "jonas.alves@mail.com" }, type: "Physical", value: 50.0, balance: 0.0, status: "Redeemed", issuedOn: "2025-02-05", expiresOn: "2026-02-05" },
  { id: "gift-3", code: "GFT-A1003", recipient: { name: "Eli Duarte", email: "eli.duarte@mail.com" }, type: "Digital", value: 200.0, balance: 200.0, status: "Pending", issuedOn: "2025-05-20", expiresOn: "2026-05-20" },
  { id: "gift-4", code: "GFT-A1004", recipient: { name: "Nicolas Pacheco", email: "nicolas.pacheco@mail.com" }, type: "Physical", value: 150.0, balance: 75.0, status: "Active", issuedOn: "2025-03-02", expiresOn: "2026-03-02" },
  { id: "gift-5", code: "GFT-A1005", recipient: { name: "Theo Farias", email: "theo.farias@mail.com" }, type: "Digital", value: 75.0, balance: 0.0, status: "Expired", issuedOn: "2024-01-10", expiresOn: "2025-01-10" },
  { id: "gift-6", code: "GFT-A1001", recipient: { name: "Greta Alves", email: "greta.alves@mail.com" }, type: "Digital", value: 100.0, balance: 45.0, status: "Active", issuedOn: "2025-04-12", expiresOn: "2026-04-12" },
  { id: "gift-7", code: "GFT-A1007", recipient: { name: "Elisa Alves", email: "elisa.alves@mail.com" }, type: "Physical", value: 250.0, balance: 75.0, status: "Active", issuedOn: "2025-03-15", expiresOn: "2026-03-15" },
  { id: "gift-8", code: "GFT-A1008", recipient: { name: "Milo Alves", email: "milo.alves@mail.com" }, type: "Digital", value: 75.0, balance: 0.0, status: "Redeemed", issuedOn: "2025-02-05", expiresOn: "2026-02-05" },
  { id: "gift-9", code: "GFT-A1009", recipient: { name: "Heitor Alves", email: "heitor.alves@mail.com" }, type: "Physical", value: 120.0, balance: 40.0, status: "Active", issuedOn: "2025-04-18", expiresOn: "2026-04-18" },
  { id: "gift-10", code: "GFT-A1010", recipient: { name: "Heitor Duarte", email: "heitor.duarte@mail.com" }, type: "Digital", value: 200.0, balance: 0.0, status: "Expired", issuedOn: "2024-03-01", expiresOn: "2025-03-01" },
  { id: "gift-11", code: "GFT-A1011", recipient: { name: "Fabio Neri", email: "fabio.neri@mail.com" }, type: "Physical", value: 300.0, balance: 260.0, status: "Active", issuedOn: "2025-01-08", expiresOn: "2026-01-08" },
  { id: "gift-12", code: "GFT-A1012", recipient: { name: "Enzo Pacheco", email: "enzo.pacheco@mail.com" }, type: "Digital", value: 150.0, balance: 0.0, status: "Redeemed", issuedOn: "2025-02-15", expiresOn: "2026-02-15" },
];
