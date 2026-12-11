import type { FlagCode } from "./flags";
import type { BrandName, Delta, Tone } from "./types";

export const PERIOD_OPTIONS: { value: string; label: string }[] = [
  { value: "all", label: "All Time" },
  { value: "today", label: "Today" },
  { value: "last_7_days", label: "Last 7 Days" },
  { value: "last_30_days", label: "Last 30 Days" },
  { value: "last_90_days", label: "Last 90 Days" },
  { value: "this_month", label: "This Month" },
  { value: "last_month", label: "Last Month" },
];

export const DEFAULT_PERIOD = "last_90_days";

/** Total Orders: pedidos e reembolsos empilhados em 15 dias. */
export const ORDERS_DAYS: string[] = Array.from({ length: 15 }, (_, index) => `${index + 1}D`);
export const ORDERS_SERIES = [
  { name: "Orders", data: [68, 52, 56, 66, 53, 59, 95, 70, 83, 51, 97, 80, 64, 88, 102] },
  { name: "Refunds", data: [5, 6, 4, 7, 7, 4, 9, 8, 11, 3, 10, 6, 8, 6, 9] },
];

export type DeviceShare = { id: string; label: string; share: number; sessions: string; tone: Tone };

export const DEVICE_SHARES: DeviceShare[] = [
  { id: "mobile", label: "Mobile Phone", share: 69.4, sessions: "41,927 Sessions", tone: "secondary" },
  { id: "desktop", label: "Desktop", share: 30.6, sessions: "18,476 Sessions", tone: "info" },
];

export type GoalRow = { id: string; goal: string; completed: string; target: string; progress: string };

export const VISITOR_GOALS: GoalRow[] = [
  { id: "visitors", goal: "Total Visitors", completed: "824,300", target: "1,000,000", progress: "82%" },
  { id: "mobile", goal: "Mobile Traffic", completed: "41,927", target: "60,000", progress: "69%" },
  { id: "desktop", goal: "Desktop Traffic", completed: "18,476", target: "30,000", progress: "61%" },
];

export type SubscriberChannel = { id: string; label: string; gained: string; share: number; tone: Tone };

export const SUBSCRIBER_CHANNELS: SubscriberChannel[] = [
  { id: "email", label: "Email Marketing", gained: "34,920", share: 27.41, tone: "secondary" },
  { id: "social", label: "Social Marketing", gained: "58,775", share: 46.13, tone: "info" },
  { id: "direct", label: "Direct", gained: "33,645", share: 26.46, tone: "success" },
];

export type SessionMetricId = "session-users" | "total-sessions" | "session-bounce-rate" | "session-duration";

export type SessionMetric = {
  id: SessionMetricId;
  label: string;
  icon: string;
  value: string;
  delta: Delta;
  /** Sufixo do eixo Y e do tooltip. */
  unit: "k" | "%" | "duration";
  visitors: number[];
  pageViews: number[];
};

const SESSION_DAYS = 30;

/** Série determinística: onda senoidal arredondada (substitui os números aleatórios do tema). */
function wave(base: number, amplitude: number, phase: number): number[] {
  return Array.from({ length: SESSION_DAYS }, (_, day) => Math.round(base + amplitude * Math.sin(day / 3 + phase)));
}

export const SESSION_DAY_LABELS: string[] = Array.from({ length: SESSION_DAYS }, (_, day) => String(day + 1));

export const SESSION_METRICS: SessionMetric[] = [
  {
    id: "session-users",
    label: "Users",
    icon: "tabler:users",
    value: "39.03k",
    delta: { direction: "up", value: "3.02%" },
    unit: "k",
    visitors: [16, 19, 19, 16, 16, 14, 15, 15, 17, 17, 19, 19, 18, 18, 20, 20, 18, 18, 22, 22, 20, 20, 18, 18, 20, 20, 18, 20, 20, 22],
    pageViews: [21, 24, 24, 21, 21, 19, 20, 20, 22, 22, 24, 24, 23, 23, 25, 25, 23, 23, 27, 27, 25, 25, 23, 23, 25, 25, 23, 25, 25, 27],
  },
  {
    id: "total-sessions",
    label: "Sessions",
    icon: "tabler:eye",
    value: "42.15k",
    delta: { direction: "down", value: "4.78%" },
    unit: "k",
    visitors: wave(30, 8, 0),
    pageViews: wave(38, 8, 1),
  },
  {
    id: "session-bounce-rate",
    label: "Bounce Rate",
    icon: "tabler:trending-up",
    value: "21.20k",
    delta: { direction: "down", value: "31.39%" },
    unit: "%",
    visitors: wave(45, 12, 2),
    pageViews: wave(55, 12, 3),
  },
  {
    id: "session-duration",
    label: "Session Duration",
    icon: "tabler:clock",
    value: "3m 12s",
    delta: { direction: "up", value: "7.92%" },
    unit: "duration",
    visitors: wave(130, 60, 4),
    pageViews: wave(200, 80, 5),
  },
];

export const AUDIENCE_COUNTERS: { id: string; icon: string; value: string }[] = [
  { id: "users", icon: "tabler:users", value: "183" },
  { id: "views", icon: "tabler:device-analytics", value: "101" },
];

export const USERS_DONUT_SERIES: number[] = [44, 55, 41];
export const USERS_DONUT_LABELS: string[] = ["Organic", "Referral", "Paid"];

export const TOP_PAGES: { id: string; path: string; views: string; bounceRate: string }[] = [
  { id: "analytics", path: "/dashboard-analytics", views: "25", bounceRate: "87.5%" },
  { id: "crm", path: "/dashboard-crm", views: "15", bounceRate: "21.48%" },
  { id: "ubold", path: "/ubold/dashboard", views: "10", bounceRate: "63.59%" },
];

export type CountrySessions = { id: string; flag: FlagCode; country: string; sessions: string; share: number; tone: Tone };

export const COUNTRY_SESSIONS: CountrySessions[] = [
  { id: "us", flag: "us", country: "United States", sessions: "67.5k", share: 72.15, tone: "secondary" },
  { id: "in", flag: "in", country: "India", sessions: "7.92k", share: 28.65, tone: "info" },
  { id: "br", flag: "br", country: "Brazil", sessions: "89.05k", share: 62.5, tone: "warning" },
  { id: "ca", flag: "ca", country: "Canada", sessions: "5.3k", share: 42.2, tone: "success" },
];

export type TrafficSource = { id: string; brand: BrandName; label: string; visits: string; share: number; tone: Tone };

/** Ordem de leitura do grid de 2 colunas do original (esquerda e direita alternadas). */
export const TRAFFIC_SOURCES: TrafficSource[] = [
  { id: "google", brand: "google", label: "Google", visits: "87.8k", share: 72, tone: "warning" },
  { id: "meta", brand: "meta", label: "Meta", visits: "77.7k", share: 66, tone: "primary" },
  { id: "instagram", brand: "instagram", label: "Instagram", visits: "42.9k", share: 30, tone: "danger" },
  { id: "telegram", brand: "telegram", label: "Telegram", visits: "31.5k", share: 46, tone: "success" },
  { id: "linkedin", brand: "linkedin", label: "LinkedIn", visits: "58.5k", share: 43, tone: "info" },
  { id: "x", brand: "x", label: "Twitter X", visits: "22.6k", share: 29, tone: "dark" },
  { id: "dribbble", brand: "dribbble", label: "Dribbble", visits: "2.85k", share: 12, tone: "secondary" },
  { id: "whatsapp", brand: "whatsapp", label: "WhatsApp", visits: "3.1k", share: 18, tone: "danger" },
  { id: "messenger", brand: "messenger", label: "Messenger", visits: "9.08k", share: 18, tone: "primary" },
  { id: "snapchat", brand: "snapchat", label: "Snapchat", visits: "5.8k", share: 9, tone: "warning" },
];

export type BrowserShare = { id: string; brand: BrandName; label: string; share: string; delta: Delta };

export const BROWSER_SHARES: BrowserShare[] = [
  { id: "chrome", brand: "chrome", label: "Chrome", share: "62.5%", delta: { direction: "down", value: "5.06%" } },
  { id: "firefox", brand: "firefox", label: "Firefox", share: "12.3%", delta: { direction: "down", value: "1.5%" } },
  { id: "safari", brand: "safari", label: "Safari", share: "9.86%", delta: { direction: "up", value: "1.03%" } },
  { id: "brave", brand: "brave", label: "Brave", share: "3.15%", delta: { direction: "down", value: "0.3%" } },
  { id: "opera", brand: "opera", label: "Opera", share: "3.01%", delta: { direction: "up", value: "1.58%" } },
  { id: "tor", brand: "tor", label: "Tor", share: "2.8%", delta: { direction: "up", value: "0.01%" } },
  { id: "edge", brand: "edge", label: "Edge", share: "4.25%", delta: { direction: "up", value: "0.75%" } },
  { id: "other", brand: "other", label: "Other", share: "6.38%", delta: { direction: "up", value: "3.6%" } },
];

export type PageAnalyticsRow = {
  id: string;
  path: string;
  referral: string;
  views: string;
  avgTime: string;
  bounceRate: string;
  conversionRate: string;
};

export const PAGE_ANALYTICS: PageAnalyticsRow[] = [
  { id: "r1", path: "/dashboard", referral: "Direct", views: "3,980", avgTime: "02m:12s", bounceRate: "19.5%", conversionRate: "4.3%" },
  { id: "r2", path: "/pricing", referral: "Google", views: "1,742", avgTime: "01m:49s", bounceRate: "22.1%", conversionRate: "6.7%" },
  { id: "r3", path: "/features", referral: "LinkedIn", views: "2,310", avgTime: "02m:05s", bounceRate: "17.8%", conversionRate: "5.4%" },
  { id: "r4", path: "/blog/how-to-boost-sales", referral: "Twitter", views: "1,128", avgTime: "03m:14s", bounceRate: "14.9%", conversionRate: "2.2%" },
  { id: "r5", path: "/docs/get-started", referral: "Reddit", views: "2,540", avgTime: "04m:01s", bounceRate: "11.2%", conversionRate: "7.9%" },
  { id: "r6", path: "/signup", referral: "Newsletter", views: "3,780", avgTime: "02m:29s", bounceRate: "28.5%", conversionRate: "9.1%" },
  { id: "r7", path: "/account/settings", referral: "Instagram", views: "1,690", avgTime: "01m:36s", bounceRate: "16.3%", conversionRate: "3.9%" },
  { id: "r8", path: "/reports/weekly-performance", referral: "Direct", views: "2,245", avgTime: "02m:08s", bounceRate: "17.2%", conversionRate: "4.1%" },
  { id: "r9", path: "/help/faq", referral: "Google", views: "3,015", avgTime: "01m:23s", bounceRate: "23.9%", conversionRate: "2.8%" },
  { id: "r10", path: "/products", referral: "Instagram", views: "4,680", avgTime: "02m:51s", bounceRate: "18.4%", conversionRate: "6.3%" },
  { id: "r11", path: "/downloads", referral: "Referral", views: "1,395", avgTime: "03m:22s", bounceRate: "13.6%", conversionRate: "7.4%" },
  { id: "r12", path: "/contact", referral: "Facebook", views: "2,920", avgTime: "01m:41s", bounceRate: "21.7%", conversionRate: "3.6%" },
];

export const PAGE_SIZE_OPTIONS: { value: string; label: string }[] = [5, 10, 15, 20, 50].map((size) => ({
  value: String(size),
  label: `${size} rows`,
}));
export const DEFAULT_PAGE_SIZE = 5;
