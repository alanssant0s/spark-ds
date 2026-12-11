import type { PhotoKey, IsoDate } from "./types";

export type CampaignStatus = "In Progress" | "Success" | "Scheduled" | "Failed" | "Ongoing";

export type Campaign = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  name: string;
  creator: string;
  /** Orçamento em USD. */
  budget: number;
  /** Meta de receita em USD. */
  goal: number;
  status: CampaignStatus;
  tags: string[];
  createdDate: IsoDate;
  /** Hora local no formato "2:45 PM". */
  createdTime: string;
};

export const CAMPAIGN_STATUSES: readonly CampaignStatus[] = ["In Progress", "Success", "Scheduled", "Failed", "Ongoing"];

export const CAMPAIGNS: Campaign[] = [
  { id: "cmp-01", photo: "user-5", name: "Q4 Lead Nurture Campaign", creator: "Cora Pacheco", budget: 12500, goal: 80000, status: "In Progress", tags: ["Email", "Retargeting", "Automation"], createdDate: "2025-08-21", createdTime: "2:45 PM" },
  { id: "cmp-02", photo: "user-7", name: "Holiday Flash Sale", creator: "Sandra Walton", budget: 6000, goal: 30000, status: "Success", tags: ["Seasonal", "SMS"], createdDate: "2024-12-05", createdTime: "11:00 AM" },
  { id: "cmp-03", photo: "user-4", name: "Product Launch Webinar", creator: "Sandra Walton", budget: 10000, goal: 65000, status: "Scheduled", tags: ["Webinar", "Leads"], createdDate: "2025-09-01", createdTime: "9:15 AM" },
  { id: "cmp-04", photo: "user-8", name: "Back-to-School Promo", creator: "Clara Moura", budget: 4800, goal: 25000, status: "Failed", tags: ["Email", "Discount"], createdDate: "2025-07-15", createdTime: "4:30 PM" },
  { id: "cmp-05", photo: "user-3", name: "Spring Email Blast", creator: "Pia Leal", budget: 7200, goal: 40000, status: "Success", tags: ["Newsletter", "Organic"], createdDate: "2025-03-18", createdTime: "1:00 PM" },
  { id: "cmp-06", photo: "user-2", name: "Customer Loyalty Program", creator: "Lily Chen", budget: 9500, goal: 70000, status: "Ongoing", tags: ["Rewards", "Customer Retention"], createdDate: "2025-08-28", createdTime: "10:00 AM" },
  { id: "cmp-07", photo: "user-9", name: "Referral Boost Campaign", creator: "Iara Moura", budget: 5000, goal: 20000, status: "Success", tags: ["Referral", "Growth"], createdDate: "2025-06-04", createdTime: "9:00 AM" },
  { id: "cmp-08", photo: "user-10", name: "App Download Drive", creator: "Denis Moura", budget: 3200, goal: 15000, status: "In Progress", tags: ["Mobile", "Ads"], createdDate: "2025-08-12", createdTime: "3:15 PM" },
  { id: "cmp-09", photo: "user-9", name: "Abandoned Cart Recovery", creator: "Clara Pacheco", budget: 2000, goal: 12000, status: "Failed", tags: ["Email", "Recovery"], createdDate: "2025-07-29", createdTime: "5:50 PM" },
  { id: "cmp-10", photo: "user-10", name: "Local Awareness Campaign", creator: "Fran Pacheco", budget: 4700, goal: 28000, status: "Scheduled", tags: ["Geo Targeting", "Brand"], createdDate: "2025-09-02", createdTime: "8:10 AM" },
  { id: "cmp-11", photo: "user-1", name: "Video Ad Campaign", creator: "Denis Leal", budget: 9900, goal: 55000, status: "Ongoing", tags: ["YouTube", "Video"], createdDate: "2025-08-14", createdTime: "12:00 PM" },
];
