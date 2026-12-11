import type { FlagCode } from "./flags";
import type { ActivityItem, Delta, Tone } from "./types";

export type CrmKpiChart = "area" | "radial" | "bars";

export type CrmKpi = {
  id: string;
  label: string;
  icon: string;
  value: string;
  delta: Delta;
  /** "2.3k Up" / "0.4k Down". */
  change: string;
  chart: CrmKpiChart;
};

export const CRM_KPIS: CrmKpi[] = [
  { id: "leads", label: "Leads Generated", icon: "tabler:users", value: "48.20k", delta: { direction: "up", value: "5.12%" }, change: "2.3k Up", chart: "area" },
  { id: "qualified", label: "Qualified Leads", icon: "tabler:user-check", value: "12.80k", delta: { direction: "down", value: "3.45%" }, change: "0.4k Down", chart: "radial" },
  { id: "deals", label: "Deals Closed", icon: "tabler:briefcase", value: "9.75k", delta: { direction: "up", value: "2.94%" }, change: "1.1k Up", chart: "area" },
  { id: "revenue", label: "Revenue Generated", icon: "tabler:currency-dollar", value: "$5.63M", delta: { direction: "up", value: "4.21%" }, change: "$32.4k Up", chart: "bars" },
];

export const QUALIFIED_LEADS_PERCENT = 70;

export const OVERVIEW_RANGES: { id: string; label: string }[] = [
  { id: "all", label: "All" },
  { id: "1m", label: "1M" },
  { id: "6m", label: "6M" },
  { id: "1y", label: "1Y" },
];

export type OverviewMetric = {
  id: string;
  label: string;
  icon: string;
  iconTone: Tone;
  value: string;
  badge: { tone: "success" | "danger" | "neutral"; text: string; icon?: string };
};

export const OVERVIEW_METRICS: OverviewMetric[] = [
  { id: "revenue", label: "Revenue", icon: "tabler:cash", iconTone: "success", value: "$56.63k", badge: { tone: "danger", text: "3.91%", icon: "tabler:chevron-down" } },
  { id: "orders", label: "Orders", icon: "tabler:truck", iconTone: "info", value: "9,842", badge: { tone: "success", text: "8.72%", icon: "tabler:chevron-up" } },
  { id: "users", label: "New Users", icon: "tabler:users-group", iconTone: "dark", value: "95.3k", badge: { tone: "success", text: "11.2%", icon: "tabler:chevron-up" } },
  { id: "contract", label: "New Contract", icon: "tabler:heart-handshake", iconTone: "dark", value: "851", badge: { tone: "neutral", text: "0.00%" } },
];

export const DASH_REVENUE_SERIES = [
  { name: "Revenue", type: "area" as const, data: [28, 30, 42, 43, 45, 58, 62, 64, 63, 68, 72, 56] },
  { name: "Deals Closed", type: "line" as const, data: [20, 22, 25, 28, 26, 24, 21, 26, 30, 32, 31, 34] },
  { name: "New Leads", type: "bar" as const, data: [38, 45, 52, 48, 56, 62, 58, 66, 60, 72, 70, 76] },
  { name: "Active Clients", type: "bar" as const, data: [18, 20, 19, 23, 22, 25, 27, 29, 28, 31, 32, 34] },
];

export const MOST_LEADS_SERIES: number[] = [112, 234, 88, 144];
export const MOST_LEADS_LABELS: string[] = ["Newsletter", "Instagram", "WhatsApp", "Website"];

export type LeadSource = { id: string; label: string; icon: string; tone: Tone; delta: Delta };

export const LEAD_SOURCES: LeadSource[] = [
  { id: "newsletter", label: "Newsletter", icon: "tabler:speakerphone", tone: "primary", delta: { direction: "up", value: "6.37%" } },
  { id: "instagram", label: "Instagram", icon: "tabler:user-hexagon", tone: "danger", delta: { direction: "up", value: "34.8%" } },
  { id: "whatsapp", label: "WhatsApp", icon: "tabler:settings-2", tone: "success", delta: { direction: "down", value: "8.9%" } },
  { id: "website", label: "Website", icon: "tabler:world", tone: "warning", delta: { direction: "up", value: "44.3%" } },
];

export type DealStatus = "Paused" | "New" | "Cold Lead" | "Canceled" | "Deal Won";

export type PipelineStage = "Strategy Development" | "Target Identification" | "Valuation Analysis" | "Negotiations" | "Deal Closure";

export const PIPELINE_STAGES: PipelineStage[] = [
  "Strategy Development",
  "Target Identification",
  "Valuation Analysis",
  "Negotiations",
  "Deal Closure",
];

export type DealRow = {
  id: string;
  name: string;
  company: string;
  /** Quantidade de etapas concluídas (0..5). */
  stagesDone: number;
  /** Etapa cancelada é desenhada em vermelho. */
  stageTone: "success" | "danger";
  closingDate: string;
  owner: string;
  value: string;
  status: DealStatus;
};

export const DEALS: DealRow[] = [
  { id: "#DH874", name: "AdamM09", company: "Rex Audio", stagesDone: 3, stageTone: "success", closingDate: "20 Apr, 2024", owner: "Alexa Newsome", value: "USD $100.1K", status: "Paused" },
  { id: "#DH809", name: "Sensor Lecto", company: "Morville", stagesDone: 2, stageTone: "success", closingDate: "31 Dec, 2024", owner: "Marina Leal", value: "CAD $95K", status: "New" },
  { id: "#DH807", name: "Dhvanil", company: "Olson's Market", stagesDone: 4, stageTone: "success", closingDate: "05 Jun, 2024", owner: "Peter Hein", value: "AUD $65.95K", status: "Cold Lead" },
  { id: "#DH805", name: "KHCoal", company: "Erlebacher's", stagesDone: 1, stageTone: "danger", closingDate: "25 Aug, 2024", owner: "Gladys Rivas", value: "IN ₹296.1K", status: "Canceled" },
  { id: "#DH800", name: "Haniyo", company: "Colonial Stores", stagesDone: 5, stageTone: "success", closingDate: "30 Sep, 2024", owner: "Joan Wisdom", value: "USD $25.9K", status: "Deal Won" },
  { id: "#DH798", name: "Lunotech", company: "Northbridge Ltd", stagesDone: 2, stageTone: "success", closingDate: "12 Jan, 2025", owner: "Greta Pacheco", value: "USD $78.3K", status: "Paused" },
  { id: "#DH792", name: "TechHive", company: "Urban Labs", stagesDone: 3, stageTone: "success", closingDate: "08 Mar, 2025", owner: "Karen Miles", value: "EUR €120.4K", status: "New" },
  { id: "#DH788", name: "PixelForge", company: "Bright Mart", stagesDone: 1, stageTone: "success", closingDate: "15 Jul, 2025", owner: "Oscar Brent", value: "GBP £58.7K", status: "Cold Lead" },
  { id: "#DH780", name: "RedCore", company: "Highland Co.", stagesDone: 1, stageTone: "danger", closingDate: "21 Feb, 2025", owner: "Enzo Duarte", value: "USD $42.3K", status: "Canceled" },
  { id: "#DH776", name: "BluEdge", company: "Arcton Energy", stagesDone: 5, stageTone: "success", closingDate: "10 Oct, 2024", owner: "Rita Moura", value: "USD $310.2K", status: "Deal Won" },
  { id: "#DH770", name: "CloudNova", company: "Prime Retail", stagesDone: 1, stageTone: "success", closingDate: "28 May, 2025", owner: "Jonas Pacheco", value: "USD $54.1K", status: "Paused" },
  { id: "#DH765", name: "Finexa", company: "Beacon Stores", stagesDone: 1, stageTone: "danger", closingDate: "02 Feb, 2025", owner: "Marina Pacheco", value: "USD $19.8K", status: "Canceled" },
];

export const DEAL_STATUS_OPTIONS: DealStatus[] = ["Paused", "New", "Cold Lead", "Canceled", "Deal Won"];
export const DEAL_PAGE_SIZES: number[] = [5, 10, 15, 20];

export type PerformerRow = { id: string; name: string; role: string; leads: number; deals: number; tasks: number };

export const TOP_PERFORMERS: PerformerRow[] = [
  { id: "t1", name: "Raul Duarte", role: "Senior Sales Executive", leads: 187, deals: 154, tasks: 49 },
  { id: "t2", name: "Ines Alves", role: "Senior Sales Executive", leads: 235, deals: 127, tasks: 83 },
  { id: "t3", name: "Pete Burdine", role: "Senior Sales Executive", leads: 365, deals: 148, tasks: 62 },
  { id: "t4", name: "Estela Pacheco", role: "Senior Sales Executive", leads: 753, deals: 159, tasks: 258 },
  { id: "t5", name: "Kevin Grove", role: "Senior Sales Executive", leads: 458, deals: 126, tasks: 73 },
];

export type LocationSession = { id: string; flag: FlagCode; country: string; sessions: string; users: string; share: string };

export const LOCATION_SESSIONS: LocationSession[] = [
  { id: "us", flag: "us", country: "United States", sessions: "196,584", users: "187,232", share: "48.63%" },
  { id: "in", flag: "in", country: "India", sessions: "145,845", users: "126,874", share: "36.08%" },
  { id: "au", flag: "au", country: "Australia", sessions: "95,845", users: "90,127", share: "23.41%" },
];

export const CRM_ACTIVITY: ActivityItem[] = [
  { id: "c1", title: "15 New Leads Added", description: "Fresh inbound leads were captured from the website and synced automatically.", author: "Vitor Alves", icon: "tabler:user-plus", tone: "primary" },
  { id: "c2", title: "Lead Follow-Up Emails Sent", description: "Follow-up messages were sent to all leads who have not responded within 48 hours.", author: "Tomas Duarte", icon: "tabler:messages", tone: "success" },
  { id: "c3", title: "Sales Calls Logged", description: "20 outbound calls were recorded for prospects in the “Negotiation” stage.", author: "Enzo Neri", icon: "tabler:phone-call", tone: "warning" },
  { id: "c4", title: "Team Member Assigned to Deals", description: "Three deals were reassigned to the senior sales team for faster conversion.", author: "Yasmin Alves", icon: "tabler:users", tone: "info" },
  { id: "c5", title: "Deals Moved to Lost Stage", description: "4 deals were marked as “Lost” due to inactivity or declined proposals.", author: "Iara Pacheco", icon: "tabler:x", tone: "danger" },
  { id: "c6", title: "Two Deals Successfully Closed", description: "Two high-value deals were marked “Won” and moved to the onboarding pipeline.", author: "Estela Duarte", icon: "tabler:briefcase", tone: "secondary" },
];

export const CRM_ACTIVITY_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "log", label: "View Activity Log" },
  { id: "filter", label: "Filter Activities" },
  { id: "export", label: "Export Logs" },
  { id: "clear", label: "Clear Activity", danger: true },
];

export const LOCATION_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "top", label: "Show Top Countries" },
  { id: "city", label: "View City Breakdown" },
  { id: "compare", label: "Compare Date Range" },
  { id: "download", label: "Download Report" },
  { id: "clear", label: "Clear Filters" },
];
