import type { WorkTone } from "./types";

export type IssueStatus = "In Progress" | "Open" | "Resolved" | "Review" | "Pending" | "In Review";

export type Issue = {
  id: string;
  title: string;
  status: IssueStatus;
  statusTone: WorkTone;
  assignee: string;
  /** Datas no formato dd.MM.yyyy, como no tema. */
  created: string;
  dueLabel: "Due" | "Resolved";
  due: string;
  tags: readonly string[];
  /** Percentual 0–100. */
  progress: number;
  comments: number;
  files: number;
  description?: string;
  attachments?: readonly string[];
};

export const ISSUE_STATUS_OPTIONS: readonly IssueStatus[] = ["Open", "In Progress", "In Review", "Review", "Pending", "Resolved"];

export const ISSUES: readonly Issue[] = [
  { id: "ISSUE-104", title: "User profile update not saving on mobile devices", status: "In Progress", statusTone: "warning", assignee: "Nara Farias", created: "10.02.2025", dueLabel: "Due", due: "15.02.2025", tags: ["Mobile", "UI", "Urgent"], progress: 60, comments: 12, files: 3, description: "User profile update is not saving correctly on mobile devices. This issue occurs on iOS Safari and Android Chrome. Needs urgent fix before next release.", attachments: ["profile-update-bug.txt", "screenshot-mobile.png"] },
  { id: "ISSUE-105", title: "Payment gateway fails to respond on checkout", status: "Open", statusTone: "danger", assignee: "Eli Neri", created: "08.02.2025", dueLabel: "Due", due: "14.02.2025", tags: ["Payments", "Critical"], progress: 25, comments: 8, files: 2 },
  { id: "ISSUE-106", title: "Dark mode breaks UI on dashboard view", status: "Resolved", statusTone: "success", assignee: "Pia Pacheco", created: "03.02.2025", dueLabel: "Resolved", due: "07.02.2025", tags: ["UI", "Enhancement"], progress: 100, comments: 15, files: 1 },
  { id: "ISSUE-107", title: "Push notifications are delayed by 5–10 minutes", status: "Review", statusTone: "info", assignee: "Zeca Duarte", created: "11.02.2025", dueLabel: "Due", due: "17.02.2025", tags: ["Notification", "Backend"], progress: 40, comments: 5, files: 0 },
  { id: "ISSUE-108", title: "Contact page returns 404 after deployment", status: "Pending", statusTone: "secondary", assignee: "Marina Moura", created: "09.02.2025", dueLabel: "Due", due: "13.02.2025", tags: ["Deployment", "Routing"], progress: 10, comments: 2, files: 1 },
  { id: "ISSUE-109", title: "Export to PDF does not include chart section", status: "In Review", statusTone: "warning", assignee: "Breno Duarte", created: "12.02.2025", dueLabel: "Due", due: "18.02.2025", tags: ["Export", "Charts"], progress: 50, comments: 6, files: 2 },
  { id: "ISSUE-110", title: "Search bar does not return any results for valid keywords", status: "Open", statusTone: "danger", assignee: "Tomas Pacheco", created: "13.02.2025", dueLabel: "Due", due: "16.02.2025", tags: ["Search", "Bug"], progress: 20, comments: 4, files: 0 },
  { id: "ISSUE-111", title: "Email verification link expires instantly after signup", status: "In Progress", statusTone: "warning", assignee: "Hugo Moura", created: "10.02.2025", dueLabel: "Due", due: "20.02.2025", tags: ["Authentication", "High Priority"], progress: 45, comments: 6, files: 1 },
  { id: "ISSUE-112", title: "Footer links appear broken on Safari browser", status: "Review", statusTone: "info", assignee: "Paulo Leal", created: "12.02.2025", dueLabel: "Due", due: "19.02.2025", tags: ["UI", "Safari", "Low"], progress: 30, comments: 3, files: 0 },
  { id: "ISSUE-113", title: "Reports are showing times in UTC instead of local timezone", status: "Pending", statusTone: "secondary", assignee: "Eva Neri", created: "14.02.2025", dueLabel: "Due", due: "22.02.2025", tags: ["Reports", "Timezone"], progress: 15, comments: 1, files: 1 },
];

/** Tom do selo de cada status; usado ao criar ou editar uma issue. */
export const ISSUE_STATUS_TONE: Record<IssueStatus, WorkTone> = {
  "In Progress": "warning",
  Open: "danger",
  Resolved: "success",
  Review: "info",
  Pending: "secondary",
  "In Review": "warning",
};
