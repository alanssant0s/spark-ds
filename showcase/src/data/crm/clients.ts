import type { PhotoKey, CountryRef, IsoDate } from "./types";

export type ClientType = "Project" | "Contract" | "Retainer";
export type ClientStatus = "Active" | "Pending" | "Inactive";

export type Client = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  name: string;
  email: string;
  phone: string;
  country: CountryRef;
  enrolled: IsoDate;
  type: ClientType;
  jobTitle: string;
  status: ClientStatus;
};

export const CLIENT_TYPES: readonly ClientType[] = ["Project", "Contract", "Retainer"];
export const CLIENT_STATUSES: readonly ClientStatus[] = ["Active", "Pending", "Inactive"];

export const CLIENTS: Client[] = [
  { id: "client-01", photo: "user-7", name: "Iris Duarte", email: "emily@startupwave.io", phone: "+1 (415) 992-3412", country: { code: "US", label: "US" }, enrolled: "2024-02-02", type: "Project", jobTitle: "Frontend Developer", status: "Active" },
  { id: "client-02", photo: "user-3", name: "Lina Leal", email: "liam@creativelogic.net", phone: "+44 20 7946 0958", country: { code: "GB", label: "UK" }, enrolled: "2024-01-15", type: "Contract", jobTitle: "UI/UX Designer", status: "Pending" },
  { id: "client-03", photo: "user-4", name: "Noa Pacheco", email: "sofia@designhub.de", phone: "+49 89 1234 5678", country: { code: "DE", label: "DE" }, enrolled: "2024-03-12", type: "Project", jobTitle: "Visual Designer", status: "Active" },
  { id: "client-04", photo: "user-5", name: "Gabi Neri", email: "carlos@techlaunch.mx", phone: "+52 55 1234 9876", country: { code: "MX", label: "MX" }, enrolled: "2024-01-08", type: "Contract", jobTitle: "Full Stack Developer", status: "Inactive" },
  { id: "client-05", photo: "user-6", name: "Iara Leal", email: "nina@pixelhype.in", phone: "+91 99876 54321", country: { code: "IN", label: "IN" }, enrolled: "2024-02-19", type: "Project", jobTitle: "Brand Strategist", status: "Active" },
  { id: "client-06", photo: "user-8", name: "Kael Pacheco", email: "oliver@brandflow.sg", phone: "+65 6789 1234", country: { code: "SG", label: "SG" }, enrolled: "2024-01-30", type: "Retainer", jobTitle: "Creative Director", status: "Pending" },
  { id: "client-07", photo: "user-9", name: "Tais Moura", email: "maya@visiontokyo.jp", phone: "+81 3 1234 5678", country: { code: "JP", label: "JP" }, enrolled: "2024-03-05", type: "Project", jobTitle: "Product Designer", status: "Active" },
  { id: "client-08", photo: "user-10", name: "Bruno Alves", email: "lucas@devstudio.br", phone: "+55 11 99876 5432", country: { code: "BR", label: "BR" }, enrolled: "2024-02-24", type: "Contract", jobTitle: "Backend Engineer", status: "Active" },
  { id: "client-09", photo: "user-9", name: "Anna Schmidt", email: "anna@uxhaus.de", phone: "+49 30 4567 8910", country: { code: "DE", label: "DE" }, enrolled: "2024-03-09", type: "Retainer", jobTitle: "UX Consultant", status: "Pending" },
  { id: "client-10", photo: "user-10", name: "Nara Farias", email: "jason@webfoundry.au", phone: "+61 2 9876 1234", country: { code: "AU", label: "AU" }, enrolled: "2024-03-14", type: "Contract", jobTitle: "Web Developer", status: "Active" },
];
