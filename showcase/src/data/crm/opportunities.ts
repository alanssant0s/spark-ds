import type { PhotoKey, BrandKey, IsoDate, PersonContact } from "./types";

export type OpportunityStage = "Proposal Sent" | "Qualification" | "Negotiation" | "Won" | "Lost";
export type OpportunityStatus = "Open" | "In Progress" | "Closed";
export type OpportunityPriority = "High" | "Medium" | "Low";

export type Opportunity = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  name: string;
  /** Empresa que aparece em "By: ...". */
  vendor: string;
  brand: BrandKey;
  contact: PersonContact;
  stage: OpportunityStage;
  /** Valor em USD. */
  value: number;
  closeDate: IsoDate;
  leadSource: string;
  owner: string;
  status: OpportunityStatus;
  priority: OpportunityPriority;
};

export const OPPORTUNITY_STAGES: readonly OpportunityStage[] = ["Proposal Sent", "Qualification", "Negotiation", "Won", "Lost"];
export const OPPORTUNITY_STATUSES: readonly OpportunityStatus[] = ["Open", "In Progress", "Closed"];
export const OPPORTUNITY_PRIORITIES: readonly OpportunityPriority[] = ["High", "Medium", "Low"];

export const OPPORTUNITIES: Opportunity[] = [
  { id: "#OP007501", photo: "user-1", name: "Website Redesign Deal", vendor: "Google Inc.", brand: "google", contact: { name: "Jonas Moura", email: "john@acme.com" }, stage: "Proposal Sent", value: 12500, closeDate: "2025-08-15", leadSource: "Referral", owner: "Lia Neri", status: "Open", priority: "High" },
  { id: "#OP007502", photo: "user-2", name: "Enterprise SaaS Suite", vendor: "Microsoft Corp.", brand: "microsoft", contact: { name: "Heitor Pacheco", email: "priya@globex.com" }, stage: "Qualification", value: 50000, closeDate: "2025-09-10", leadSource: "LinkedIn", owner: "Yasmin Duarte", status: "In Progress", priority: "Medium" },
  { id: "#OP009123", photo: "user-5", name: "Cloud Analytics Pro", vendor: "Google LLC", brand: "google", contact: { name: "Vera Moura", email: "aarav@nextgen.io" }, stage: "Negotiation", value: 75000, closeDate: "2025-10-18", leadSource: "Website", owner: "Denis Moura", status: "Closed", priority: "Low" },
  { id: "#OP009201", photo: "user-3", name: "Retail Insights Pro", vendor: "Amazon Inc.", brand: "amazon", contact: { name: "Yasmin Leal", email: "meena@retailhub.io" }, stage: "Won", value: 92000, closeDate: "2025-11-02", leadSource: "Email", owner: "Hugo Leal", status: "Closed", priority: "High" },
  { id: "#OP009202", photo: "user-7", name: "AI Compute Suite", vendor: "Apple Inc.", brand: "apple", contact: { name: "Kabir Shah", email: "kabir@aicore.ai" }, stage: "Qualification", value: 64500, closeDate: "2025-10-15", leadSource: "Referral", owner: "Fabio Moura", status: "Open", priority: "High" },
  { id: "#OP009203", photo: "user-4", name: "Ad Manager Pro", vendor: "Dropbox", brand: "dropbox", contact: { name: "Beto Leal", email: "sana@adstack.com" }, stage: "Won", value: 120000, closeDate: "2025-12-09", leadSource: "LinkedIn", owner: "Jonas Moura", status: "Closed", priority: "Low" },
  { id: "#OP009204", photo: "user-6", name: "TeamCollab Enterprise", vendor: "Slack Technologies", brand: "slack", contact: { name: "Jatin Desai", email: "jatin@collabzone.net" }, stage: "Proposal Sent", value: 48000, closeDate: "2025-09-30", leadSource: "Webinar", owner: "Levi Duarte", status: "In Progress", priority: "Low" },
  { id: "#OP009205", photo: "user-8", name: "Virtual Events Suite", vendor: "Spotify Inc.", brand: "spotify", contact: { name: "Lina George", email: "lina@meetpro.io" }, stage: "Lost", value: 33000, closeDate: "2025-10-22", leadSource: "Cold Call", owner: "Mark Evans", status: "Closed", priority: "Medium" },
  { id: "#OP009312", photo: "user-9", name: "Streamlytics Dashboard", vendor: "Starbucks Inc.", brand: "starbucks", contact: { name: "Helena Moura", email: "ravi@streamlytics.co" }, stage: "Qualification", value: 58900, closeDate: "2025-11-05", leadSource: "Trade Show", owner: "Jessica Moore", status: "In Progress", priority: "High" },
  { id: "#OP009313", photo: "user-10", name: "Hospitality CRM Suite", vendor: "Airbnb Inc.", brand: "airbnb", contact: { name: "Davi Neri", email: "isabella@aircrm.com" }, stage: "Proposal Sent", value: 41200, closeDate: "2025-11-12", leadSource: "Inbound", owner: "Eva Duarte", status: "Open", priority: "Medium" },
];
