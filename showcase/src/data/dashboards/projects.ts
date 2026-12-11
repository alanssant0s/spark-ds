import type { StripKpi, Tone } from "./types";

export type ProjectKpi = StripKpi;

export const PROJECT_KPIS: ProjectKpi[] = [
  { id: "projects", label: "Total Projects", value: "6,847", icon: "tabler:briefcase", tone: "secondary", delta: { direction: "down", value: "9.19%" } },
  { id: "tasks", label: "Total Tasks", value: "9.60k", icon: "tabler:invoice", tone: "primary", delta: { direction: "up", value: "26.87%" } },
  { id: "earnings", label: "Avg. Project Earnings", value: "$98.24k", icon: "tabler:wallet", tone: "warning", delta: { direction: "up", value: "3.51%" } },
  { id: "productivity", label: "Productivity", value: "87.84%", icon: "tabler:trending-up", tone: "success", delta: { direction: "down", value: "1.05%" } },
];

/** Segundos do cronômetro "Today's Hours" ao abrir a página (05:30:57). */
export const TRACKER_INITIAL_SECONDS = 5 * 3600 + 30 * 60 + 57;

export const STATUS_BREAKDOWN_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "details", label: "View All Status Details" },
  { id: "filter", label: "Filter by Status" },
  { id: "range", label: "Change Date Range" },
  { id: "export", label: "Export Breakdown" },
  { id: "reset", label: "Reset Status View", danger: true },
];

export type StatusLegend = { id: string; label: string; count: number; tone: Tone; delta: "up" | "down" };

export const STATUS_LEGEND: StatusLegend[] = [
  { id: "completed", label: "Completed", count: 965, tone: "secondary", delta: "down" },
  { id: "progress", label: "In Progress", count: 75, tone: "warning", delta: "up" },
  { id: "yet", label: "Yet to Start", count: 102, tone: "secondary", delta: "up" },
  { id: "cancelled", label: "Cancelled", count: 96, tone: "danger", delta: "down" },
];

export const PERFORMANCE_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "report", label: "View Detailed Report" },
  { id: "filter", label: "Filter by Project" },
  { id: "range", label: "Select Date Range" },
  { id: "csv", label: "Export as CSV" },
  { id: "reset", label: "Reset Analytics", danger: true },
];

export const PERFORMANCE_TOTALS: { id: string; label: string; value: string }[] = [
  { id: "number", label: "Number of Projects", value: "7,845" },
  { id: "active", label: "Active Projects", value: "289" },
  { id: "revenue", label: "Revenue", value: "$982.5k" },
  { id: "hours", label: "Working Hours", value: "~12,559h" },
];

export type ScheduleEvent = { id: string; time: string; title: string; icon: string; tone: Tone };

export const SCHEDULE: ScheduleEvent[] = [
  { id: "kickoff", time: "08:00 AM - 09:30 AM", title: "Project Kickoff Meeting", icon: "tabler:briefcase", tone: "primary" },
  { id: "review", time: "10:00 AM - 11:15 AM", title: "UI/UX Review Session", icon: "tabler:brand-figma", tone: "info" },
  { id: "collab", time: "04:00 PM - 05:30 PM", title: "Team Collaboration Session", icon: "tabler:users", tone: "secondary" },
];

/** Data fixa do calendário (renderização determinística). */
export const CALENDAR_TODAY = { year: 2026, month: 11, day: 10 } as const;

export type ProjectStatus = "Early Stage" | "In Progress" | "On Track" | "Delayed" | "On Schedule" | "Planning";

export type ProjectRow = {
  id: string;
  client: string;
  name: string;
  deadline: string;
  budget: string;
  team: string;
  lead: string;
  status: ProjectStatus;
};

export const PROJECTS: ProjectRow[] = [
  { id: "p1", client: "Google", name: "New Dashboard", deadline: "17 Aug, 26", budget: "$8,950", team: "UI/UX Team", lead: "Sean Kemper", status: "Early Stage" },
  { id: "p2", client: "Microsoft", name: "Azure Migration", deadline: "05 Sep, 26", budget: "$12,500", team: "Cloud Team", lead: "Eva Pacheco", status: "In Progress" },
  { id: "p3", client: "Amazon", name: "E-Commerce Redesign", deadline: "29 Oct, 26", budget: "$18,200", team: "Frontend Team", lead: "Jacob Wilson", status: "On Track" },
  { id: "p4", client: "Spotify", name: "Music Analytics Tool", deadline: "11 Nov, 26", budget: "$9,750", team: "Analytics Team", lead: "Jonas Leal", status: "Delayed" },
  { id: "p5", client: "Tesla", name: "EV Monitoring System", deadline: "06 Dec, 26", budget: "$21,300", team: "Tech Team", lead: "Fran Neri", status: "On Schedule" },
  { id: "p6", client: "Meta", name: "Social Feed Optimization", deadline: "21 Jan, 26", budget: "$14,680", team: "AI Team", lead: "Fran Duarte", status: "Planning" },
];

export const PROJECT_STATUS_TONE: Record<ProjectStatus, Tone> = {
  "Early Stage": "info",
  "In Progress": "warning",
  "On Track": "success",
  Delayed: "danger",
  "On Schedule": "success",
  Planning: "primary",
};

export type TaskStatus = "In Progress" | "Completed" | "Pending" | "Blocked" | "Reviewing";

export type TaskRow = {
  id: string;
  due: string;
  name: string;
  dueDate: string;
  assignee: string;
  status: TaskStatus;
  timeSpent: string;
};

export const TASKS: TaskRow[] = [
  { id: "t1", due: "Due in 2 days", name: "Fix Homepage Layout Issues", dueDate: "14 Sep, 26", assignee: "Raul Leal", status: "In Progress", timeSpent: "1h 45min" },
  { id: "t2", due: "Due in 1 day", name: "Update User Profile API", dueDate: "15 Sep, 26", assignee: "Nina Neri", status: "Completed", timeSpent: "4h 10min" },
  { id: "t3", due: "Due in 5 days", name: "Create Dashboard Widgets", dueDate: "19 Sep, 26", assignee: "Ursula Moura", status: "Pending", timeSpent: "0h 00min" },
  { id: "t4", due: "Due in 7 days", name: "Fix Login Authentication Bug", dueDate: "21 Sep, 26", assignee: "Fabio Pacheco", status: "Blocked", timeSpent: "1h 05min" },
  { id: "t5", due: "Due today", name: "Write Release Notes for v2.1", dueDate: "14 Sep, 26", assignee: "Fran Duarte", status: "Reviewing", timeSpent: "45min" },
  { id: "t6", due: "Due in 4 days", name: "Design New Notification Icons", dueDate: "18 Sep, 26", assignee: "Victoria Mills", status: "Completed", timeSpent: "2h 30min" },
];

export const TASK_STATUS_TONE: Record<TaskStatus, "neutral" | "primary" | "success" | "warning" | "danger"> = {
  "In Progress": "primary",
  Completed: "success",
  Pending: "warning",
  Blocked: "danger",
  Reviewing: "primary",
};

export const ROW_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "view", label: "View Project" },
  { id: "edit", label: "Edit Project" },
  { id: "archive", label: "Archive Project", danger: true },
];

export const WORK_LIST_PAGE_SIZES: number[] = [5, 10, 15, 20, 50];
export const WORK_LIST_DEFAULT_PAGE_SIZE = 5;
