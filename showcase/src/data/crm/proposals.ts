import type { BrandKey, IsoDate } from "./types";

export type ProposalStatus = "Pending" | "Approved" | "Declined" | "In Review" | "Sent";

export type Proposal = {
  id: string;
  subject: string;
  brand: BrandKey;
  client: string;
  /** Valor em USD. */
  value: number;
  createdDate: IsoDate;
  /** Hora local no formato "10:00 AM". */
  createdTime: string;
  openTill: IsoDate;
  openTillTime: string;
  status: ProposalStatus;
};

export const PROPOSAL_STATUSES: readonly ProposalStatus[] = ["Pending", "Approved", "Declined", "In Review", "Sent"];

export const PROPOSALS: Proposal[] = [
  { id: "#PS008101", subject: "SEO Optimization Campaign", brand: "google", client: "Google Inc", value: 18900, createdDate: "2025-07-12", createdTime: "10:00 AM", openTill: "2025-07-30", openTillTime: "11:59 PM", status: "Pending" },
  { id: "#PS008102", subject: "New Mobile App Development", brand: "apple", client: "Apple Inc.", value: 35000, createdDate: "2025-07-18", createdTime: "3:15 PM", openTill: "2025-08-15", openTillTime: "12:00 PM", status: "Approved" },
  { id: "#PS008103", subject: "Marketing Retargeting Plan", brand: "meta", client: "Meta Platforms", value: 22750, createdDate: "2025-07-22", createdTime: "9:30 AM", openTill: "2025-08-10", openTillTime: "5:00 PM", status: "Declined" },
  { id: "#PS008104", subject: "UI/UX Redesign for SaaS App", brand: "figma", client: "Figma Inc.", value: 9800, createdDate: "2025-07-24", createdTime: "11:20 AM", openTill: "2025-08-07", openTillTime: "6:00 PM", status: "In Review" },
  { id: "#PS008105", subject: "Cloud Infrastructure Setup", brand: "airbnb", client: "AirBNB", value: 45000, createdDate: "2025-07-26", createdTime: "9:10 AM", openTill: "2025-08-09", openTillTime: "5:00 PM", status: "Approved" },
  { id: "#PS008106", subject: "Digital Marketing Strategy", brand: "asana", client: "Asana", value: 27600, createdDate: "2025-07-25", createdTime: "2:30 PM", openTill: "2025-08-08", openTillTime: "3:00 PM", status: "Pending" },
  { id: "#PS008107", subject: "Backend API Integration", brand: "microsoft", client: "Microsoft Enterprise", value: 14200, createdDate: "2025-07-23", createdTime: "1:00 PM", openTill: "2025-08-01", openTillTime: "2:00 PM", status: "Sent" },
  { id: "#PS008108", subject: "Performance Audit Report", brand: "dropbox", client: "Dropbox", value: 6500, createdDate: "2025-07-20", createdTime: "4:45 PM", openTill: "2025-07-28", openTillTime: "11:00 AM", status: "Declined" },
  { id: "#PS008109", subject: "Data Migration Strategy", brand: "dropbox", client: "Dropbox Inc.", value: 19400, createdDate: "2025-07-19", createdTime: "3:20 PM", openTill: "2025-08-03", openTillTime: "10:00 AM", status: "Pending" },
  { id: "#PS008110", subject: "Customer Portal UI Design", brand: "openai", client: "ChatGPT", value: 31000, createdDate: "2025-07-18", createdTime: "12:15 PM", openTill: "2025-08-02", openTillTime: "6:00 PM", status: "Approved" },
  { id: "#PS008111", subject: "Mobile Analytics Dashboard", brand: "hm", client: "Mixpanel", value: 15900, createdDate: "2025-07-16", createdTime: "4:00 PM", openTill: "2025-07-30", openTillTime: "5:00 PM", status: "Sent" },
  { id: "#PS008112", subject: "AI-Powered Lead Generator", brand: "openai", client: "OpenAI", value: 52300, createdDate: "2025-07-21", createdTime: "1:45 PM", openTill: "2025-08-04", openTillTime: "11:00 AM", status: "In Review" },
  { id: "#PS008113", subject: "Enterprise Security Audit", brand: "shell", client: "Cloudflare", value: 40750, createdDate: "2025-07-22", createdTime: "9:15 AM", openTill: "2025-08-06", openTillTime: "4:00 PM", status: "Declined" },
];
