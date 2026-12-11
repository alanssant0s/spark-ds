import type { BrandKey, IsoDate, PhotoKey, Tone } from "./types";

export type LeadStatus = "In Progress" | "Proposal Sent" | "Follow Up" | "Pending" | "Rejected" | "Negotiation";

export type LeadTag = { label: string; tone: Tone };

export type Lead = {
  id: string;
  customer: string;
  brand: BrandKey;
  company: string;
  email: string;
  phone: string;
  /** Valor em USD. */
  amount: number;
  tag: LeadTag;
  assignee: PhotoKey;
  status: LeadStatus;
  created: IsoDate;
};

export const LEAD_STATUSES: readonly LeadStatus[] = ["In Progress", "Proposal Sent", "Follow Up", "Pending", "Rejected", "Negotiation"];

export const LEADS: Lead[] = [
  { id: "#LD007842", customer: "R. Thompson", brand: "amazon", company: "Amazon Web Services", email: "contact@aws.com", phone: "+1 206-555-0199", amount: 150000, tag: { label: "Cloud", tone: "info" }, assignee: "user-10", status: "In Progress", created: "2025-07-12" },
  { id: "#LD007865", customer: "S. Kapoor", brand: "microsoft", company: "Microsoft", email: "s.kapoor@microt.com", phone: "+44 20 7946 0991", amount: 98500, tag: { label: "AI", tone: "warning" }, assignee: "user-2", status: "Proposal Sent", created: "2025-07-21" },
  { id: "#LD007866", customer: "A. Patel", brand: "google", company: "Google", email: "amit.patel@google.com", phone: "+1 650-253-0000", amount: 120000, tag: { label: "Cloud", tone: "success" }, assignee: "user-3", status: "Follow Up", created: "2025-07-22" },
  { id: "#LD007867", customer: "J. Fernandes", brand: "airbnb", company: "Airbnb Inc", email: "j.fernandes@adobe.com", phone: "+1 408-536-6000", amount: 65000, tag: { label: "Design", tone: "danger" }, assignee: "user-4", status: "Pending", created: "2025-07-23" },
  { id: "#LD007868", customer: "M. Zhang", brand: "apple", company: "Apple Platforms", email: "ming.zhang@apple.com", phone: "+1 650-308-7300", amount: 142000, tag: { label: "VR", tone: "secondary" }, assignee: "user-5", status: "In Progress", created: "2025-07-23" },
  { id: "#LD007869", customer: "N. Sharma", brand: "asana", company: "Asana", email: "n.sharma@netflix.com", phone: "+1 408-540-3700", amount: 75500, tag: { label: "Streaming", tone: "info" }, assignee: "user-6", status: "Rejected", created: "2025-07-24" },
  { id: "#LD007870", customer: "K. Williams", brand: "dropbox", company: "Dropbox", email: "k.williams@tesila.com", phone: "+1 310-420-6600", amount: 110250, tag: { label: "EV", tone: "neutral" }, assignee: "user-7", status: "Negotiation", created: "2025-07-24" },
  { id: "#LD007871", customer: "L. Mehra", brand: "airbnb", company: "Airbnb", email: "l.mehra@airbnb.com", phone: "+1 415-555-0102", amount: 87000, tag: { label: "Travel", tone: "danger" }, assignee: "user-8", status: "Proposal Sent", created: "2025-07-24" },
  { id: "#LD007872", customer: "R. Iyer", brand: "slack", company: "Slack", email: "r.iyer@slackhq.com", phone: "+1 628-555-0111", amount: 332000, tag: { label: "Collaboration", tone: "info" }, assignee: "user-9", status: "In Progress", created: "2025-07-24" },
  { id: "#LD007873", customer: "E. Fernandez", brand: "spotify", company: "Spotify", email: "emma.f@spotify.com", phone: "+46 31 123 456", amount: 917000, tag: { label: "Music", tone: "success" }, assignee: "user-10", status: "Pending", created: "2025-07-25" },
];
