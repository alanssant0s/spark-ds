import type { Progress, WorkTone } from "./types";

type ProjectBase = {
  id: string;
  name: string;
  updated: string;
  status: string;
  tone: WorkTone;
  /** Percentual 0–100 da barra de progresso. */
  progress: number;
  /** Ids de `MEMBERS`. */
  memberIds: readonly string[];
};

/** Uma das quatro métricas do cartão de projeto (ícone, valor, legenda). */
export type ProjectMetric = {
  icon: string;
  value: string;
  caption: string;
};

export type GridProject = ProjectBase & {
  icon: string;
  /** Tom do ícone quando difere do tom de status/progresso. */
  iconTone?: WorkTone;
  metrics: readonly [ProjectMetric, ProjectMetric, ProjectMetric, ProjectMetric];
};

export type ListProject = ProjectBase & {
  icon: string;
  tasks: Progress;
  /** Selo ao lado das tarefas: "+4 New" ou concluído. */
  newTasks: number;
  attachments: string;
  comments: string;
  dueDate: string;
  /** Fração visual da barra (o tema usa larguras Tailwind variadas). */
  barPercent: number;
};

const metrics = (
  tasks: [string, string],
  files: [string, string],
  comments: [string, string],
  due: [string, string],
): GridProject["metrics"] => [
  { icon: "tabler:list-check", value: tasks[0], caption: tasks[1] },
  { icon: "tabler:paperclip", value: files[0], caption: files[1] },
  { icon: "tabler:message", value: comments[0], caption: comments[1] },
  { icon: "tabler:calendar-clock", value: due[0], caption: due[1] },
];

export const GRID_PROJECTS: readonly GridProject[] = [
  {
    id: "ai-analytics",
    name: "AI Analytics Dashboard",
    icon: "tabler:robot",
    iconTone: "primary",
    tone: "success",
    status: "In Progress",
    updated: "Updated 5 minutes ago",
    progress: 65,
    memberIds: ["ava-brooks", "liam-carter", "sophia-lee", "noah-kim"],
    metrics: metrics(["18/60", "Assets & docs"], ["15 Files", "Tasks"], ["5 Comments", "Latest: today"], ["10 Jun, 2025", "Due date"]),
  },
  {
    id: "crm-club",
    name: "CRM Web Platform for Club",
    icon: "tabler:dashboard",
    tone: "warning",
    status: "Pending",
    updated: "Updated 2 hours ago",
    progress: 42,
    memberIds: ["emma-watson", "james-nolan", "olivia-reed"],
    metrics: metrics(["45/120", "Features"], ["28 Files", "Resources"], ["19 Comments", "Latest: 30m ago"], ["02 Aug, 2025", "Due date"]),
  },
  {
    id: "ecommerce-app",
    name: "E-Commerce Mobile App",
    icon: "tabler:shopping-cart",
    tone: "info",
    status: "Review",
    updated: "Updated 1 day ago",
    progress: 78,
    memberIds: ["daniel-craig", "nina-bryant", "daniel-west"],
    metrics: metrics(["32/80", "Screens"], ["21 Assets", "UI / Icons"], ["12 Comments", "Design Feedback"], ["18 Dec, 2025", "Launch Target"]),
  },
  {
    id: "hr-portal",
    name: "HR Employee Portal - Web & Mobile",
    icon: "tabler:users",
    tone: "secondary",
    status: "On Hold",
    updated: "Updated 30 minutes ago",
    progress: 33,
    memberIds: ["sophie-allen", "ethan-moore", "ava-brooks"],
    metrics: metrics(["12/40", "Modules"], ["9 Files", "Policies"], ["3 Comments", "Feedback"], ["22 Apr, 2025", "Review"]),
  },
  {
    id: "saas-billing",
    name: "SaaS Billing System - Starbucks",
    icon: "tabler:invoice",
    tone: "danger",
    status: "Critical",
    updated: "Updated 12 minutes ago",
    progress: 54,
    memberIds: ["liam-carter", "sophia-lee", "noah-kim", "emma-watson"],
    metrics: metrics(["50/70", "APIs"], ["32 Docs", "Integration"], ["16 Comments", "Team"], ["12 Jul, 2025", "Launch"]),
  },
  {
    id: "lms",
    name: "Learning Management System",
    icon: "tabler:school",
    tone: "info",
    status: "Review",
    updated: "Updated 1 hour ago",
    progress: 60,
    memberIds: ["james-nolan", "olivia-reed", "daniel-craig"],
    metrics: metrics(["40/100", "Modules"], ["14 Files", "PDF / Docs"], ["6 Comments", "Instructor"], ["05 May, 2025", "Next milestone"]),
  },
  {
    id: "warehouse",
    name: "Warehouse Inventory System",
    icon: "tabler:building-warehouse",
    tone: "dark",
    status: "Monitoring",
    updated: "Updated 6 hours ago",
    progress: 47,
    memberIds: ["nina-bryant", "daniel-west", "sophie-allen", "ethan-moore", "ava-brooks"],
    metrics: metrics(["120/450", "Items Tracked"], ["48 Files", "Reports"], ["9 Comments", "Audit"], ["14 Mar, 2025", "Next Check"]),
  },
  {
    id: "fitness-app",
    name: "Fitness Tracker App - Tracky",
    icon: "tabler:activity",
    tone: "success",
    status: "Stable",
    updated: "Updated 3 days ago",
    progress: 78,
    memberIds: ["liam-carter", "sophia-lee", "noah-kim", "emma-watson"],
    metrics: metrics(["22/45", "Features"], ["12 Media", "Images/Videos"], ["7 Comments", "Community"], ["30 Sep, 2025", "Goal"]),
  },
];

export const LIST_PROJECTS: readonly ListProject[] = [
  {
    id: "l-ai-analytics",
    name: "AI Analytics Dashboard",
    icon: "tabler:code",
    updated: "Updated 5 minutes ago",
    status: "In Progress",
    tone: "success",
    tasks: { done: 18, total: 60 },
    newTasks: 4,
    attachments: "15 Files",
    comments: "5 Comments",
    dueDate: "10 May, 2025",
    progress: 65,
    barPercent: 65,
    memberIds: ["ava-brooks", "liam-carter", "sophia-lee", "noah-kim"],
  },
  {
    id: "l-ecommerce",
    name: "E-commerce Platform",
    icon: "tabler:device-desktop",
    updated: "Updated 12 minutes ago",
    status: "Pending Review",
    tone: "warning",
    tasks: { done: 10, total: 40 },
    newTasks: 0,
    attachments: "8 Files",
    comments: "3 Comments",
    dueDate: "12 May, 2025",
    progress: 25,
    barPercent: 25,
    memberIds: ["emma-watson", "james-nolan", "olivia-reed"],
  },
  {
    id: "l-ui-kit",
    name: "UI Kit Design",
    icon: "tabler:brush",
    updated: "Updated 30 minutes ago",
    status: "Overdue",
    tone: "danger",
    tasks: { done: 20, total: 40 },
    newTasks: 0,
    attachments: "12 Files",
    comments: "7 Comments",
    dueDate: "5 May, 2025",
    progress: 50,
    barPercent: 50,
    memberIds: ["daniel-craig"],
  },
  {
    id: "l-website",
    name: "Website Redesign",
    icon: "tabler:world",
    updated: "Updated 1 hour ago",
    status: "In Review",
    tone: "info",
    tasks: { done: 15, total: 30 },
    newTasks: 1,
    attachments: "6 Files",
    comments: "2 Comments",
    dueDate: "18 May, 2025",
    progress: 50,
    barPercent: 50,
    memberIds: ["nina-bryant", "daniel-west", "sophie-allen"],
  },
  {
    id: "l-marketing",
    name: "Marketing Report",
    icon: "tabler:chart-bar",
    updated: "Updated 2 hours ago",
    status: "Completed",
    tone: "primary",
    tasks: { done: 40, total: 40 },
    newTasks: 0,
    attachments: "20 Files",
    comments: "10 Comments",
    dueDate: "1 May, 2025",
    progress: 100,
    barPercent: 100,
    memberIds: ["ethan-moore", "ava-brooks", "liam-carter", "sophia-lee"],
  },
  {
    id: "l-pitch",
    name: "Sales Pitch Deck",
    icon: "tabler:bulb",
    updated: "Updated 45 minutes ago",
    status: "In Review",
    tone: "info",
    tasks: { done: 9, total: 12 },
    newTasks: 1,
    attachments: "5 Files",
    comments: "1 Comments",
    dueDate: "9 May, 2025",
    progress: 75,
    barPercent: 75,
    memberIds: ["noah-kim", "emma-watson"],
  },
  {
    id: "l-mobile-ui",
    name: "Mobile UI Mockups",
    icon: "tabler:speakerphone",
    updated: "Updated yesterday",
    status: "In Progress",
    tone: "success",
    tasks: { done: 6, total: 10 },
    newTasks: 3,
    attachments: "7 Files",
    comments: "0 Comments",
    dueDate: "6 May, 2025",
    progress: 60,
    barPercent: 60,
    memberIds: ["james-nolan", "olivia-reed", "daniel-craig", "nina-bryant"],
  },
  {
    id: "l-server",
    name: "Server Maintenance",
    icon: "tabler:database",
    updated: "Updated 3 days ago",
    status: "Scheduled",
    tone: "secondary",
    tasks: { done: 3, total: 3 },
    newTasks: 0,
    attachments: "2 Files",
    comments: "1 Comments",
    dueDate: "3 May, 2025",
    progress: 100,
    barPercent: 100,
    memberIds: ["daniel-west", "sophie-allen", "ethan-moore", "ava-brooks"],
  },
  {
    id: "l-security",
    name: "Security Audit",
    icon: "tabler:bug",
    updated: "Updated last week",
    status: "On Hold",
    tone: "dark",
    tasks: { done: 5, total: 10 },
    newTasks: 1,
    attachments: "6 Files",
    comments: "4 Comments",
    dueDate: "2 May, 2025",
    progress: 50,
    barPercent: 50,
    memberIds: ["liam-carter", "sophia-lee"],
  },
  {
    id: "l-plugin",
    name: "Plugin Development",
    icon: "tabler:settings",
    updated: "Updated 4 days ago",
    status: "Pending",
    tone: "dark",
    tasks: { done: 2, total: 6 },
    newTasks: 1,
    attachments: "4 Files",
    comments: "2 Comments",
    dueDate: "7 May, 2025",
    progress: 33,
    barPercent: 33,
    memberIds: ["noah-kim"],
  },
];

/** Opções dos filtros de projeto (grid/list). */
export const PROJECT_GRID_STATUSES = ["On Track", "Delayed", "At Risk", "Completed"] as const;
export const PROJECT_TEAMS = ["Design", "Development", "Marketing", "QA"] as const;
export const PROJECT_DEADLINES = ["This Week", "This Month", "Next Month", "No Deadline"] as const;
export const PROJECT_LIST_STATUSES = [
  "In Progress",
  "Pending Review",
  "Overdue",
  "In Review",
  "Completed",
  "Scheduled",
  "On Hold",
  "Pending",
] as const;
