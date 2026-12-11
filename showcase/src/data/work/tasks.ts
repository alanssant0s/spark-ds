import type { Priority, TaskStatus } from "./types";

export type TaskRow = {
  id: string;
  title: string;
  created: string;
  createdTime: string;
  assignee: string;
  /** "+2 members", "Solo", "QA Team"... */
  team: string;
  due: string;
  subtasksDone: number;
  subtasksTotal: number;
  status: TaskStatus;
  priority: Priority;
  comments: number;
  /** Prazo vencido: o tema pinta o ícone de calendário de vermelho. */
  overdue?: true;
};

export const TASK_STATUS_FILTERS = ["New", "In Progress", "Completed", "In Review", "Cancelled"] as const;
export const TASK_PRIORITY_FILTERS = ["High", "Medium", "Low"] as const;

/** Linhas da lista de tarefas (ordem do tema). */
export const TASK_ROWS: readonly TaskRow[] = [
  { id: "task-1", title: "Complete Presentation Slides for Meeting", created: "9 May, 2025", createdTime: "10:10 AM", assignee: "Cruise ⚒️", team: "+2 members", due: "Today", subtasksDone: 0, subtasksTotal: 7, status: "New", priority: "High", comments: 1 },
  { id: "task-2", title: "Finalize Product Roadmap for Launch", created: "8 Oct, 2025", createdTime: "2:30 PM", assignee: "Maria 💻", team: "+2 members", due: "29 Oct, 2025", subtasksDone: 5, subtasksTotal: 10, status: "In Progress", priority: "Medium", comments: 14 },
  { id: "task-3", title: "Design Marketing Campaign Assets", created: "6 Oct, 2025", createdTime: "5:45 PM", assignee: "Kevin", team: "+1 member", due: "29 Oct, 2025", subtasksDone: 6, subtasksTotal: 8, status: "In Progress", priority: "High", comments: 9 },
  { id: "task-4", title: "Prepare Monthly Financial Report", created: "4 Oct, 2025", createdTime: "11:00 AM", assignee: "Thomas 🏠", team: "+1 member", due: "20 Sep, 2025", overdue: true, subtasksDone: 2, subtasksTotal: 5, status: "In Progress", priority: "Medium", comments: 6 },
  { id: "task-5", title: "Conduct Team Retrospective Meeting", created: "2 Oct, 2025", createdTime: "4:00 PM", assignee: "James", team: "Solo", due: "Yesterday", subtasksDone: 4, subtasksTotal: 4, status: "Completed", priority: "Low", comments: 2 },
  { id: "task-6", title: "Review UI/UX Prototype for Dashboard", created: "1 Oct, 2025", createdTime: "9:45 AM", assignee: "Sophia 🚀", team: "+3 members", due: "22 Oct, 2025", subtasksDone: 1, subtasksTotal: 6, status: "New", priority: "High", comments: 11 },
  { id: "task-7", title: "Update Documentation and API References", created: "28 Sep, 2025", createdTime: "1:20 PM", assignee: "Liam", team: "+1 member", due: "19 Sep, 2025", overdue: true, subtasksDone: 7, subtasksTotal: 8, status: "Cancelled", priority: "Medium", comments: 5 },
  { id: "task-8", title: "Implement User Authentication Module", created: "10 Oct, 2025", createdTime: "9:00 AM", assignee: "Olivia", team: "+2 members", due: "Tomorrow", subtasksDone: 3, subtasksTotal: 10, status: "New", priority: "High", comments: 8 },
  { id: "task-9", title: "Write Test Cases for API Endpoints", created: "9 Oct, 2025", createdTime: "10:45 AM", assignee: "Ethan", team: "Solo", due: "12 Nov, 2025", subtasksDone: 1, subtasksTotal: 8, status: "In Review", priority: "Medium", comments: 3 },
  { id: "task-10", title: "Migrate Legacy Data to New Database", created: "5 Oct, 2025", createdTime: "8:00 PM", assignee: "Charlotte", team: "+1 member", due: "Next Week", subtasksDone: 2, subtasksTotal: 12, status: "In Progress", priority: "Medium", comments: 10 },
  { id: "task-11", title: "QA Review and Regression Testing", created: "3 Oct, 2025", createdTime: "3:10 PM", assignee: "Grace", team: "QA Team", due: "12 Sep, 2025", overdue: true, subtasksDone: 9, subtasksTotal: 10, status: "Cancelled", priority: "High", comments: 17 },
  { id: "task-12", title: "Optimize Application Performance Metrics", created: "1 Oct, 2025", createdTime: "12:05 PM", assignee: "Noah", team: "DevOps", due: "18 Oct, 2025", subtasksDone: 2, subtasksTotal: 7, status: "In Progress", priority: "Medium", comments: 6 },
];
