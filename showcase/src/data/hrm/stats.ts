export type MetricTrend = "up" | "down" | "flat";

/** Cartão de KPI com ícone, valor, variação e legenda (Attendance e Leaves). */
export type MetricStat = {
  icon: string;
  value: string;
  /** Unidade pequena ao lado do valor (ex.: "hrs/day"). */
  unit?: string;
  delta: string;
  /** `flat` não desenha seta. */
  trend: MetricTrend;
  label: string;
};

export const ATTENDANCE_STATS: MetricStat[] = [
  { icon: "tabler:calendar-clock", value: "22", delta: "+5%", trend: "up", label: "Total working days" },
  { icon: "tabler:user-check", value: "18", delta: "+2.4%", trend: "up", label: "Days present" },
  { icon: "tabler:plane", value: "2", delta: "-1.0%", trend: "down", label: "Days on leave" },
  { icon: "tabler:user-circle", value: "1", delta: "0%", trend: "flat", label: "Days absent" },
  { icon: "tabler:clock", value: "9.2", unit: "hrs/day", delta: "+0.8%", trend: "flat", label: "Average working hours" },
];

export const LEAVE_STATS: MetricStat[] = [
  { icon: "tabler:calendar", value: "128", delta: "+4.8%", trend: "up", label: "Total leave requests" },
  { icon: "tabler:checks", value: "92", delta: "+2.3%", trend: "up", label: "Approved leaves" },
  { icon: "tabler:hourglass", value: "21", delta: "+1.2%", trend: "up", label: "Pending approvals" },
  { icon: "tabler:x", value: "15", delta: "-0.5%", trend: "down", label: "Rejected leaves" },
  { icon: "tabler:clock", value: "2.3", unit: "days/leave", delta: "+0.7%", trend: "flat", label: "Average leave duration" },
];

export type SummaryTone = "neutral" | "success" | "danger";

/** Cartão de resumo da página Holidays: legenda acima, valor abaixo. */
export type SummaryStat = {
  icon: string;
  label: string;
  value: string;
  tone: SummaryTone;
};

export const HOLIDAY_STATS: SummaryStat[] = [
  { icon: "tabler:calendar", label: "Total Holidays", value: "14", tone: "neutral" },
  { icon: "tabler:flag", label: "Federal Holidays", value: "11", tone: "neutral" },
  { icon: "tabler:filter-2", label: "Optional Holidays", value: "3", tone: "neutral" },
  { icon: "tabler:calendar-clock", label: "Upcoming Holidays", value: "5", tone: "neutral" },
  { icon: "tabler:circle-check", label: "Active", value: "12", tone: "success" },
  { icon: "tabler:minus", label: "Inactive", value: "2", tone: "danger" },
];
