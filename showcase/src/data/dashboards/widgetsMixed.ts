import type { FlagCode } from "./flags";
import type { BrandName, GoalCardData, Tone } from "./types";

export const MIXED_GOALS: GoalCardData[] = [
  { id: "budget", kicker: "Savings Target", title: "Monthly Budget", amount: "$3,200", icon: "tabler:wallet", tone: "primary" },
  { id: "gadgets", kicker: "Goal", title: "Gadgets Upgrade", amount: "$1,800", icon: "tabler:headphones", tone: "secondary" },
  { id: "career", kicker: "Milestone", title: "Career Growth", amount: "$5,000", icon: "tabler:medal", tone: "warning" },
  { id: "fitness", kicker: "Health Plan", title: "Fitness Training", amount: "$2,400", icon: "tabler:heartbeat", tone: "danger" },
  { id: "startup", kicker: "Innovation", title: "Startup Idea", amount: "$15,000", icon: "tabler:bulb", tone: "info" },
];

export type TrafficBrand = { id: string; brand: BrandName; label: string; total: string; percent: number; tone: Tone };

/** Ordem de leitura (linha a linha) do grid de duas colunas: coluna esquerda e direita alternadas. */
export const TRAFFIC_BRANDS: TrafficBrand[] = [
  { id: "google", brand: "google", label: "Google", total: "87.8k", percent: 72, tone: "warning" },
  { id: "meta", brand: "meta", label: "Meta", total: "77.7k", percent: 66, tone: "primary" },
  { id: "instagram", brand: "instagram", label: "Instagram", total: "42.9k", percent: 30, tone: "danger" },
  { id: "telegram", brand: "telegram", label: "Telegram", total: "31.5k", percent: 46, tone: "success" },
  { id: "linkedin", brand: "linkedin", label: "LinkedIn", total: "58.5k", percent: 43, tone: "info" },
  { id: "x", brand: "x", label: "Twitter X", total: "22.6k", percent: 29, tone: "dark" },
  { id: "dribbble", brand: "dribbble", label: "Dribbble", total: "2.85k", percent: 12, tone: "secondary" },
  { id: "whatsapp", brand: "whatsapp", label: "WhatsApp", total: "3.1k", percent: 18, tone: "danger" },
  { id: "messenger", brand: "messenger", label: "Messenger", total: "9.08k", percent: 18, tone: "primary" },
  { id: "snapchat", brand: "snapchat", label: "Snapchat", total: "5.8k", percent: 9, tone: "warning" },
];

export const TRAFFIC_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "report", label: "View Detailed Report" },
  { id: "export", label: "Export Traffic Data" },
  { id: "filter", label: "Filter by Source" },
  { id: "remove", label: "Remove Widget", danger: true },
];

export type PromoBannerData = {
  id: string;
  title: string;
  text: string;
  tone: Tone;
  /** Primeiro botão com rótulo; os demais são só ícone. */
  actions: { icon: string; label?: string }[];
};

export const PROMO_BANNERS: PromoBannerData[] = [
  { id: "revenue", title: "Revenue Overview", text: "Get a quick snapshot of your company’s financial performance.", tone: "success", actions: [{ icon: "tabler:chart-bar", label: "Report" }, { icon: "tabler:phone" }, { icon: "tabler:world" }] },
  { id: "customers", title: "Customer Insights", text: "Analyze customer behavior and discover actionable trends.", tone: "info", actions: [{ icon: "tabler:users", label: "Insights" }, { icon: "tabler:mail" }, { icon: "tabler:message-circle" }] },
  { id: "alerts", title: "Performance Alerts", text: "Stay informed with real-time alerts for key business indicators.", tone: "danger", actions: [{ icon: "tabler:bell", label: "Insights" }, { icon: "tabler:share" }, { icon: "tabler:layout-dashboard" }] },
];

export type ProfileCardData = {
  id: string;
  name: string;
  flag: FlagCode;
  role: string;
  label: string;
  ratingTone: Tone;
  email: string;
  phone: string;
  city: string;
  site: string;
  updated: string;
};

export const PROFILES: ProfileCardData[] = [
  { id: "sophia", name: "Breno Alves", flag: "gb", role: "Lead UI/UX Designer", label: "Admin", ratingTone: "warning", email: "sophia@designhub.com", phone: "+44 7911 123456", city: "London, UK", site: "www.sophiacarter.com", updated: "Updated 30 min ago" },
  { id: "marcus", name: "Gael Leal", flag: "us", role: "Senior Developer", label: "Team Lead", ratingTone: "success", email: "marcus@devhub.com", phone: "+1 408-222-9876", city: "Austin, TX", site: "www.devhub.com", updated: "Updated 1 hour ago" },
  { id: "emily", name: "Fabio Moura", flag: "us", role: "Marketing Strategist", label: "Member", ratingTone: "danger", email: "emily@marketboost.com", phone: "+1 212-555-7890", city: "New York, NY", site: "www.marketboost.com", updated: "Updated 10 min ago" },
  { id: "daniel", name: "Hugo Pacheco", flag: "ca", role: "Data Analyst", label: "Contributor", ratingTone: "info", email: "daniel@analyticspro.io", phone: "+1 987-654-3210", city: "Toronto, Canada", site: "www.analyticspro.io", updated: "Updated 45 min ago" },
];

export const PROFILE_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "share", label: "Share" },
  { id: "edit", label: "Edit" },
  { id: "block", label: "Block" },
  { id: "delete", label: "Delete", danger: true },
];

export type ChatMessage = { id: string; side: "them" | "me"; author: string; text: string; time: string };

export const CHAT_MESSAGES: ChatMessage[] = [
  { id: "m1", side: "them", author: "Raul Leal", text: "Hey! Are you available for a quick call? 📞", time: "08:55 am" },
  { id: "m2", side: "me", author: "Miguel Alves", text: "Sure, give me 5 minutes. Just wrapping something up.", time: "08:57 am" },
  { id: "m3", side: "them", author: "Raul Leal", text: "Perfect. Let me know when you're ready 👍", time: "08:58 am" },
  { id: "m4", side: "me", author: "Miguel Alves", text: "Ready now. Calling you!", time: "09:00 am" },
  { id: "m5", side: "them", author: "Raul Leal", text: "Thanks for your time earlier!", time: "09:45 am" },
  { id: "m6", side: "me", author: "Miguel Alves", text: "Of course! It was a productive discussion.", time: "09:46 am" },
  { id: "m7", side: "them", author: "Raul Leal", text: "I’ll send over the updated files by noon.", time: "09:50 am" },
];

export const TRAFFIC_LEGEND: { id: string; label: string; tone: Tone | null }[] = [
  { id: "organic", label: "Organic", tone: "primary" },
  { id: "direct", label: "Direct", tone: "success" },
  { id: "campaign", label: "Campaign", tone: null },
];

/** Segmentos da barra empilhada de "Traffic Sources" (largura em %). */
export const TRAFFIC_SEGMENTS: { id: string; tone: Tone; percent: number }[] = [
  { id: "organic", tone: "primary", percent: 25 },
  { id: "direct", tone: "success", percent: 50 },
  { id: "campaign", tone: "info", percent: 15 },
];

export const TRAFFIC_URLS: { id: string; url: string; views: string; uniques: string }[] = [
  { id: "dash", url: "/dashboard", views: "9.8k", uniques: "8.5k" },
  { id: "ecom", url: "/ecommerce-index", views: "8.2k", uniques: "7.1k" },
  { id: "proj", url: "/apps/projects-overview", views: "7.6k", uniques: "6.2k" },
  { id: "contact", url: "/pages/contact", views: "5.9k", uniques: "4.8k" },
  { id: "faq", url: "/support/faq", views: "5.2k", uniques: "4.3k" },
];

export type CountryRow = { id: string; flag: FlagCode; name: string; population: string; visits: string; change: string; tone: "success" | "danger" | "warning" };

export const TOP_COUNTRIES: CountryRow[] = [
  { id: "in", flag: "in", name: "India", population: "1.43B", visits: "14,217", change: "+3.2%", tone: "success" },
  { id: "de", flag: "de", name: "Germany", population: "83.2M", visits: "10,412", change: "+1.5%", tone: "success" },
  { id: "fr", flag: "fr", name: "France", population: "67.5M", visits: "8,934", change: "-0.8%", tone: "danger" },
  { id: "us", flag: "us", name: "United States", population: "339.9M", visits: "18,522", change: "+2.1%", tone: "success" },
  { id: "gb", flag: "gb", name: "United Kingdom", population: "67.3M", visits: "7,614", change: "-1.2%", tone: "danger" },
  { id: "ca", flag: "ca", name: "Canada", population: "39.6M", visits: "6,221", change: "+0.9%", tone: "success" },
  { id: "jp", flag: "jp", name: "Japan", population: "123.3M", visits: "5,785", change: "0.0%", tone: "warning" },
  { id: "au", flag: "au", name: "Australia", population: "26.8M", visits: "4,918", change: "+1.1%", tone: "success" },
];

export const CHANNELS: { id: string; brand: BrandName; label: string; percent: number }[] = [
  { id: "facebook", brand: "meta", label: "Facebook", percent: 78 },
  { id: "instagram", brand: "instagram", label: "Instagram", percent: 54 },
  { id: "linkedin", brand: "linkedin", label: "LinkedIn", percent: 39 },
  { id: "google", brand: "google", label: "Google Search", percent: 22 },
  { id: "x", brand: "x", label: "Twitter / X", percent: 31 },
];

export const TEAM_UPDATE = {
  waiting: 5,
  reviewers: ["Dane Foster", "Ivy Brooks", "Lia Farias", "Maya Farias"],
};

export const APPROVAL = {
  title: "Design System Revamp",
  reviewers: ["Kate Moss", "Gael Farias", "Mona Diaz", "Ned Lowe"],
  extraReviewers: "+3 more reviewers",
  percent: 72,
};
