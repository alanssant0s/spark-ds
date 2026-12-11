import type { BrandKey, IsoDate } from "./types";

export type DealStage = "Proposal Sent" | "Qualified" | "Negotiation" | "Qualification" | "Won" | "Lost";

export type Deal = {
  id: string;
  name: string;
  brand: BrandKey;
  company: string;
  /** Valor em USD. */
  amount: number;
  stage: DealStage;
  /** Probabilidade de fechamento, 0 a 100. */
  probability: number;
  closingDate: IsoDate;
};

export const DEAL_STAGES: readonly DealStage[] = ["Proposal Sent", "Qualified", "Negotiation", "Qualification", "Won", "Lost"];

export const DEALS: Deal[] = [
  { id: "deal-01", name: "Enterprise Software", brand: "google", company: "Google Inc", amount: 102000, stage: "Proposal Sent", probability: 65, closingDate: "2025-08-15" },
  { id: "deal-02", name: "Marketing Automation", brand: "airbnb", company: "Airbnb", amount: 85000, stage: "Qualified", probability: 55, closingDate: "2025-08-10" },
  { id: "deal-03", name: "Cloud Storage Deal", brand: "dropbox", company: "Dropbox", amount: 47000, stage: "Negotiation", probability: 80, closingDate: "2025-08-18" },
  { id: "deal-04", name: "AI Chatbot Integration", brand: "openai", company: "OpenAI", amount: 59500, stage: "Proposal Sent", probability: 65, closingDate: "2025-08-22" },
  { id: "deal-05", name: "eCommerce Platform", brand: "apple", company: "Apple", amount: 71200, stage: "Qualification", probability: 45, closingDate: "2025-08-25" },
  { id: "deal-06", name: "Sales CRM Deal", brand: "shell", company: "Shell", amount: 95000, stage: "Won", probability: 100, closingDate: "2025-08-30" },
  { id: "deal-07", name: "Video Conferencing License", brand: "figma", company: "Figma Inc", amount: 38000, stage: "Lost", probability: 0, closingDate: "2025-09-12" },
  { id: "deal-08", name: "Customer Support Suite", brand: "starbucks", company: "Starbucks", amount: 52000, stage: "Proposal Sent", probability: 70, closingDate: "2025-09-03" },
  { id: "deal-09", name: "Project Management SaaS", brand: "slack", company: "Slack", amount: 44000, stage: "Negotiation", probability: 60, closingDate: "2025-09-06" },
  { id: "deal-10", name: "Data Visualization Tool", brand: "asana", company: "Asana", amount: 67300, stage: "Qualified", probability: 50, closingDate: "2025-09-10" },
  { id: "deal-11", name: "Team Chat Platform", brand: "slack", company: "Slack", amount: 62000, stage: "Won", probability: 100, closingDate: "2025-09-15" },
];
