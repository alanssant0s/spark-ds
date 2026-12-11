import type { Delta, StripKpi, Tone } from "./types";

export type HeroVariant = "default" | "tinted" | "solid";

export type HeroStat = {
  id: string;
  label: string;
  value: string;
  icon: string;
  delta: Delta;
  variant: HeroVariant;
};

export const HERO_STATS: HeroStat[] = [
  { id: "orders", label: "Total Orders", value: "12,540", icon: "tabler:shopping-cart", delta: { direction: "up", value: "3.2%" }, variant: "default" },
  { id: "customers", label: "New Customers", value: "1,284", icon: "tabler:users", delta: { direction: "up", value: "6.1%" }, variant: "tinted" },
  { id: "revenue", label: "Revenue", value: "$98.40k", icon: "tabler:pig-money", delta: { direction: "down", value: "2.9%" }, variant: "solid" },
  { id: "conversion", label: "Conversion Rate", value: "4.76%", icon: "tabler:trending-up", delta: { direction: "up", value: "1.4%" }, variant: "default" },
];

export const STRIP_KPIS: StripKpi[] = [
  { id: "projects", label: "Total Projects", value: "6,847", icon: "tabler:briefcase", tone: "secondary", delta: { direction: "down", value: "9.19%" } },
  { id: "tasks", label: "Total Tasks", value: "9.6k", icon: "tabler:invoice", tone: "primary", delta: { direction: "up", value: "26.87%" } },
  { id: "earnings", label: "Avg. Project Earnings", value: "$98.24k", icon: "tabler:wallet", tone: "warning", delta: { direction: "up", value: "3.51%" } },
  { id: "productivity", label: "Productivity", value: "87.84%", icon: "tabler:trending-up", tone: "success", delta: { direction: "down", value: "1.05%" } },
  { id: "completion", label: "Project Completion", value: "72.40%", icon: "tabler:circle-check", tone: "info", delta: { direction: "up", value: "3.47%" } },
];

export type ProgressStat = {
  id: string;
  icon: string;
  tone: Tone;
  value: string;
  label: string;
  progressLabel: string;
  percent: number;
};

export const PROGRESS_STATS: ProgressStat[] = [
  { id: "active", icon: "tabler:clipboard-list", tone: "info", value: "28", label: "Active Projects", progressLabel: "PROGRESS", percent: 75 },
  { id: "completed", icon: "tabler:checklist", tone: "success", value: "124", label: "Tasks Completed", progressLabel: "TARGET", percent: 88 },
  { id: "pending", icon: "tabler:clock", tone: "warning", value: "16", label: "Pending Tasks", progressLabel: "DEADLINES", percent: 42 },
  { id: "managers", icon: "tabler:user-cog", tone: "danger", value: "9", label: "Project Managers", progressLabel: "ALLOCATED", percent: 100 },
];

export type IconStatSurface = "solid" | "soft" | "light" | "dark";

export type IconStat = {
  id: string;
  value: string;
  label: string;
  icon: string;
  tone: Tone;
  surface: IconStatSurface;
};

export const ICON_STATS: IconStat[] = [
  { id: "subscriptions", value: "438", label: "New Subscriptions", icon: "tabler:bell-plus", tone: "secondary", surface: "solid" },
  { id: "tickets", value: "108", label: "Support Tickets", icon: "tabler:headset", tone: "danger", surface: "soft" },
  { id: "conversion", value: "3.7%", label: "Conversion Rate", icon: "tabler:chart-pie", tone: "dark", surface: "light" },
  { id: "growth", value: "+12.4%", label: "Revenue Growth", icon: "tabler:trending-up", tone: "dark", surface: "dark" },
];

export type DealStat = {
  id: string;
  icon: string;
  tone: Tone;
  value: string;
  unit?: string;
  /** Texto à direita do valor (variação ou rótulo). */
  side: string;
  trend?: "up" | "down";
  label: string;
  percent: number;
};

export const DEAL_STATS: DealStat[] = [
  { id: "created", icon: "tabler:contract", tone: "primary", value: "1,230", side: "9.85%", trend: "up", label: "Total deals created", percent: 9.85 },
  { id: "won", icon: "tabler:medal", tone: "success", value: "860", side: "5.20%", trend: "up", label: "Deals won", percent: 5.2 },
  { id: "lost", icon: "tabler:x", tone: "danger", value: "270", side: "2.45%", trend: "down", label: "Deals lost", percent: 2.45 },
  { id: "top", icon: "tabler:currency-dollar", tone: "warning", value: "$220,000", side: "Top value", label: "Highest deal closed", percent: 100 },
  { id: "close", icon: "tabler:clock", tone: "secondary", value: "15", unit: "days", side: "+1.1%", label: "Avg. close time", percent: 15.1 },
];

export type AiMetric = {
  id: string;
  label: string;
  icon: string;
  value: string;
  change: { direction: "up" | "down"; text: string; caption: string };
  targetLabel: string;
  target: string;
  badge: { text: string; icon: string; tone: "success" | "warning" };
};

export const AI_METRICS: AiMetric[] = [
  { id: "requests", label: "Model Requests", icon: "tabler:cpu", value: "78.4k", change: { direction: "up", text: "+6.8%", caption: "5.0k Up" }, targetLabel: "Monthly Target", target: "100k", badge: { text: "On Track", icon: "tabler:circle-check", tone: "success" } },
  { id: "inferences", label: "Successful Inferences", icon: "tabler:circle-check", value: "95.3%", change: { direction: "down", text: "-1.2%", caption: "Tiny Drop" }, targetLabel: "SLA Target", target: "98%", badge: { text: "Monitor", icon: "tabler:alert-circle", tone: "warning" } },
  { id: "response", label: "Response Time", icon: "tabler:clock", value: "185ms", change: { direction: "up", text: "+3.4%", caption: "Faster" }, targetLabel: "Latency Target", target: "200ms", badge: { text: "Great", icon: "tabler:thumb-up", tone: "success" } },
  { id: "revenue", label: "AI Revenue Impact", icon: "tabler:chart-bar", value: "$2.84M", change: { direction: "up", text: "+8.9%", caption: "$230k Up" }, targetLabel: "Quarter Goal", target: "$3.5M", badge: { text: "Ahead", icon: "tabler:circle-check", tone: "success" } },
];

export type DuotoneStat = {
  id: string;
  icon: string;
  tone: Tone;
  value: string;
  label: string;
  delta: Delta;
  /** Tom do selo da variação (o original usa amarelo em GPU Utilization). */
  badgeTone: "success" | "danger" | "warning";
};

export const DUOTONE_STATS: DuotoneStat[] = [
  { id: "tokens", icon: "tabler:cpu", tone: "primary", value: "12.5M", label: "Tokens Processed", delta: { direction: "up", value: "6.4%" }, badgeTone: "success" },
  { id: "api", icon: "tabler:cloud-plus", tone: "info", value: "284k", label: "API Requests", delta: { direction: "up", value: "4.8%" }, badgeTone: "success" },
  { id: "accuracy", icon: "tabler:target", tone: "warning", value: "98.6%", label: "Model Accuracy", delta: { direction: "up", value: "1.2%" }, badgeTone: "success" },
  { id: "latency", icon: "tabler:clock-hour-4", tone: "secondary", value: "210ms", label: "Response Time", delta: { direction: "down", value: "3.1%" }, badgeTone: "danger" },
  { id: "savings", icon: "tabler:cash", tone: "success", value: "$76.4k", label: "Cost Savings", delta: { direction: "up", value: "9.5%" }, badgeTone: "success" },
  { id: "gpu", icon: "tabler:server", tone: "danger", value: "62.3%", label: "GPU Utilization", delta: { direction: "up", value: "2.7%" }, badgeTone: "warning" },
];

export type SubscriptionStat = {
  id: string;
  title: string;
  tone: Tone;
  icon: string;
  value: string;
  caption: string;
};

export const SUBSCRIPTION_STATS: SubscriptionStat[] = [
  { id: "active", title: "Active Subscribers", tone: "success", icon: "tabler:user-check", value: "12,850", caption: "Current Active Users" },
  { id: "mrr", title: "MRR (Revenue)", tone: "primary", icon: "tabler:currency-dollar", value: "$245.6K", caption: "Monthly Recurring Revenue" },
  { id: "churn", title: "Churn Rate", tone: "danger", icon: "tabler:arrow-back-up", value: "3.25%", caption: "Lost Subscribers Rate" },
  { id: "signups", title: "New Signups", tone: "warning", icon: "tabler:user-plus", value: "1,942", caption: "New Subscribers Added" },
];
