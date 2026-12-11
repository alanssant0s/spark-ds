import type { PhotoKey, BrandKey, IsoDate } from "./types";

export type EstimationStatus = "In Review" | "Approved" | "Pending" | "Declined" | "Sent";

export type Estimation = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  project: string;
  brand: BrandKey;
  client: string;
  /** Valor estimado em USD. */
  value: number;
  estimatedBy: string;
  createdDate: IsoDate;
  /** Hora local no formato "09:30 AM". */
  createdTime: string;
  expectedClose: IsoDate;
  expectedCloseTime: string;
  status: EstimationStatus;
};

export const ESTIMATION_STATUSES: readonly EstimationStatus[] = ["In Review", "Approved", "Pending", "Declined", "Sent"];

export const ESTIMATIONS: Estimation[] = [
  { id: "#EST00042", photo: "user-5", project: "CRM System Redesign", brand: "airbnb", client: "Airbnb", value: 25000, estimatedBy: "Cora Pacheco", createdDate: "2025-07-15", createdTime: "09:30 AM", expectedClose: "2025-08-05", expectedCloseTime: "06:00 PM", status: "In Review" },
  { id: "#EST00043", photo: "user-4", project: "Lead Tracking Module", brand: "amazon", client: "Amazon", value: 14200, estimatedBy: "Clara Leal", createdDate: "2025-07-17", createdTime: "10:15 AM", expectedClose: "2025-08-02", expectedCloseTime: "04:30 PM", status: "Approved" },
  { id: "#EST00044", photo: "user-2", project: "Marketing Automation", brand: "apple", client: "Apple Inc.", value: 32000, estimatedBy: "Lina Leal", createdDate: "2025-07-18", createdTime: "01:40 PM", expectedClose: "2025-08-10", expectedCloseTime: "01:00 PM", status: "Pending" },
  { id: "#EST00045", photo: "user-3", project: "Sales Pipeline Setup", brand: "asana", client: "Asana Studio", value: 21800, estimatedBy: "Nina Pacheco", createdDate: "2025-07-19", createdTime: "03:00 PM", expectedClose: "2025-08-08", expectedCloseTime: "05:45 PM", status: "Declined" },
  { id: "#EST00046", photo: "user-1", project: "Support Portal Development", brand: "dropbox", client: "Dropbox Inc.", value: 27500, estimatedBy: "Otto Moura", createdDate: "2025-07-20", createdTime: "11:20 AM", expectedClose: "2025-08-15", expectedCloseTime: "09:00 AM", status: "In Review" },
  { id: "#EST00047", photo: "user-6", project: "Client Onboarding System", brand: "figma", client: "Figma Design", value: 16600, estimatedBy: "Gabi Duarte", createdDate: "2025-07-21", createdTime: "02:00 PM", expectedClose: "2025-08-06", expectedCloseTime: "12:00 PM", status: "Sent" },
  { id: "#EST00048", photo: "user-7", project: "Customer Insights Dashboard", brand: "meta", client: "Meta", value: 29900, estimatedBy: "Estela Leal", createdDate: "2025-07-22", createdTime: "11:00 AM", expectedClose: "2025-08-10", expectedCloseTime: "04:00 PM", status: "In Review" },
  { id: "#EST00049", photo: "user-8", project: "Workflow Automation Engine", brand: "slack", client: "Slack", value: 33750, estimatedBy: "Rosa Duarte", createdDate: "2025-07-23", createdTime: "09:30 AM", expectedClose: "2025-08-14", expectedCloseTime: "11:30 AM", status: "Approved" },
  { id: "#EST00050", photo: "user-9", project: "Partner API Integration", brand: "microsoft", client: "Microsoft", value: 17600, estimatedBy: "Iris Farias", createdDate: "2025-07-24", createdTime: "10:45 AM", expectedClose: "2025-08-12", expectedCloseTime: "03:15 PM", status: "Pending" },
  { id: "#EST00051", photo: "user-10", project: "Mobile CRM App Build", brand: "openai", client: "ChatGPT", value: 40000, estimatedBy: "Greta Moura", createdDate: "2025-07-25", createdTime: "02:30 PM", expectedClose: "2025-08-20", expectedCloseTime: "05:00 PM", status: "Sent" },
  { id: "#EST00052", photo: "user-1", project: "Smart Contact Syncing", brand: "shell", client: "Shell Petro.", value: 13250, estimatedBy: "Yara Duarte", createdDate: "2025-07-26", createdTime: "01:10 PM", expectedClose: "2025-08-16", expectedCloseTime: "11:00 AM", status: "Declined" },
];
