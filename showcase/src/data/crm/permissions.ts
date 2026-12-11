import type { IsoDate, Tone } from "./types";

export type PermissionAssignee = { label: string; tone: Tone };

export type Permission = {
  id: string;
  name: string;
  assignedTo: PermissionAssignee[];
  createdDate: IsoDate;
  /** Hora local no formato "6:43 am". */
  createdTime: string;
  users: number;
};

export const PERMISSIONS: Permission[] = [
  { id: "user-management", name: "User Management", assignedTo: [{ label: "Administrator", tone: "primary" }], createdDate: "2025-06-24", createdTime: "6:43 am", users: 12 },
  { id: "content-management", name: "Content Management", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Developer", tone: "danger" }, { label: "Analyst", tone: "primary" }, { label: "Support", tone: "secondary" }, { label: "Trial", tone: "warning" }], createdDate: "2025-02-21", createdTime: "11:05 am", users: 5 },
  { id: "financial-management", name: "Financial Management", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Analyst", tone: "info" }], createdDate: "2025-06-24", createdTime: "5:30 pm", users: 8 },
  { id: "reporting", name: "Reporting", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Analyst", tone: "info" }], createdDate: "2025-02-21", createdTime: "5:20 pm", users: 6 },
  { id: "payroll", name: "Payroll", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Analyst", tone: "info" }], createdDate: "2025-06-20", createdTime: "6:05 pm", users: 4 },
  { id: "disputes-management", name: "Disputes Management", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Developer", tone: "danger" }, { label: "Support", tone: "secondary" }], createdDate: "2025-06-24", createdTime: "5:20 pm", users: 7 },
  { id: "audit-logs", name: "Audit Logs", assignedTo: [{ label: "Administrator", tone: "primary" }], createdDate: "2025-06-23", createdTime: "4:00 pm", users: 9 },
  { id: "api-access", name: "API Access", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Trial", tone: "warning" }, { label: "DevOps", tone: "info" }], createdDate: "2025-06-22", createdTime: "2:35 pm", users: 3 },
  { id: "notification-center", name: "Notification Center", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Support", tone: "info" }], createdDate: "2025-06-22", createdTime: "8:45 am", users: 2 },
  { id: "access-logs", name: "Access Logs", assignedTo: [{ label: "Administrator", tone: "primary" }, { label: "Support", tone: "secondary" }], createdDate: "2025-06-19", createdTime: "6:10 pm", users: 5 },
];
