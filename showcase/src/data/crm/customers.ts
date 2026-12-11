import type { PhotoKey, CountryRef, IsoDate } from "./types";

export type CustomerType = "Lead" | "Prospect" | "Client";
export type CustomerStatus = "Verification Pending" | "Active" | "Inactive" | "Blocked";

export type Customer = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  name: string;
  email: string;
  phone: string;
  country: CountryRef;
  joined: IsoDate;
  type: CustomerType;
  company: string;
  status: CustomerStatus;
};

export const CUSTOMER_TYPES: readonly CustomerType[] = ["Lead", "Prospect", "Client"];
export const CUSTOMER_STATUSES: readonly CustomerStatus[] = ["Verification Pending", "Active", "Inactive", "Blocked"];

export const CUSTOMERS: Customer[] = [
  { id: "customer-01", photo: "user-2", name: "Nara Alves", email: "michael@breezetech.com", phone: "+44 7911 123456", country: { code: "GB", label: "UK" }, joined: "2024-01-15", type: "Lead", company: "BreezeTech Ltd.", status: "Verification Pending" },
  { id: "customer-02", photo: "user-3", name: "Greta Neri", email: "sara@novasoft.io", phone: "+1 (646) 555-7788", country: { code: "US", label: "US" }, joined: "2024-02-01", type: "Prospect", company: "NovaSoft", status: "Active" },
  { id: "customer-03", photo: "user-4", name: "Jonas Neri", email: "ravi@infraview.in", phone: "+91 98765 43210", country: { code: "IN", label: "IN" }, joined: "2024-03-10", type: "Client", company: "InfraView Pvt. Ltd.", status: "Inactive" },
  { id: "customer-04", photo: "user-5", name: "Katia Leal", email: "katia.leal@pixelhive.co", phone: "+82 10-1234-5678", country: { code: "KR", label: "KR" }, joined: "2023-12-20", type: "Client", company: "PixelHive Co.", status: "Blocked" },
  { id: "customer-05", photo: "user-6", name: "Yara Pacheco", email: "jean@parispro.fr", phone: "+33 6 12 34 56 78", country: { code: "FR", label: "FR" }, joined: "2024-04-05", type: "Prospect", company: "ParisPro SARL", status: "Verification Pending" },
  { id: "customer-06", photo: "user-7", name: "Iris Neri", email: "amanda@brightlabs.io", phone: "+1 (213) 555-0192", country: { code: "US", label: "US" }, joined: "2024-03-25", type: "Client", company: "BrightLabs Inc.", status: "Active" },
  { id: "customer-07", photo: "user-8", name: "Denis Alves", email: "carlos@globalreach.br", phone: "+55 11 91234-5678", country: { code: "BR", label: "BR" }, joined: "2024-02-18", type: "Prospect", company: "GlobalReach Ltd.", status: "Verification Pending" },
  { id: "customer-08", photo: "user-9", name: "Nicolas Neri", email: "lena@webnord.de", phone: "+49 176 12345678", country: { code: "DE", label: "DE" }, joined: "2024-04-03", type: "Lead", company: "WebNord GmbH", status: "Inactive" },
  { id: "customer-09", photo: "user-9", name: "Tais Leal", email: "akira@nippontech.jp", phone: "+81 90-1234-5678", country: { code: "JP", label: "JP" }, joined: "2024-02-12", type: "Client", company: "NipponTech", status: "Blocked" },
  { id: "customer-10", photo: "user-10", name: "Marina Neri", email: "sophie@créatis.fr", phone: "+33 7 89 01 23 45", country: { code: "FR", label: "FR" }, joined: "2024-02-09", type: "Client", company: "Créatis SARL", status: "Active" },
  { id: "customer-11", photo: "user-1", name: "Breno Moura", email: "john@futuredevs.com", phone: "+1 (416) 555-3210", country: { code: "CA", label: "CA" }, joined: "2024-02-05", type: "Lead", company: "FutureDevs", status: "Verification Pending" },
];
