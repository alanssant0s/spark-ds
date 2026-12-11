export type KanbanColumnId = "To Do" | "In Progress" | "In Review" | "Done";

export type KanbanPriority = "High" | "Normal" | "Medium" | "Urgent" | "Completed";

export type KanbanCard = {
  id: string;
  column: KanbanColumnId;
  priority: KanbanPriority;
  title: string;
  assignee: string;
  /** "4 Days" ou "Completed". */
  due: string;
  subtasks: number;
  links: number;
  comments: number;
};

export const KANBAN_COLUMNS: readonly KanbanColumnId[] = ["To Do", "In Progress", "In Review", "Done"];

export const KANBAN_TEAM_FILTERS = ["Product", "Engineering", "UX Design", "Customer Success", "Support"] as const;
export const KANBAN_PRIORITY_FILTERS = ["Normal", "Medium", "High", "Urgent"] as const;
export const KANBAN_STATUS_FILTERS = ["To Do", "In Progress", "Review", "Completed"] as const;

/** Estado inicial do quadro; a ordem do array define a ordem dentro de cada coluna. */
export const KANBAN_CARDS: readonly KanbanCard[] = [
  { id: "kb-1", column: "To Do", priority: "High", title: "Design onboarding flow for new user sign-up journey.", assignee: "Estela Duarte", due: "4 Days", subtasks: 3, links: 2, comments: 9 },
  { id: "kb-2", column: "To Do", priority: "Normal", title: "Create dark/light theme switcher with local storage.", assignee: "Raul Pacheco", due: "2 Days", subtasks: 4, links: 1, comments: 6 },
  { id: "kb-3", column: "To Do", priority: "Medium", title: "Write documentation for project setup and deployment.", assignee: "Heitor Leal", due: "6 Days", subtasks: 3, links: 1, comments: 10 },
  { id: "kb-4", column: "To Do", priority: "High", title: "Fix payment failed callback issue in checkout API.", assignee: "Nicolas Pacheco", due: "1 Days", subtasks: 5, links: 2, comments: 14 },
  { id: "kb-5", column: "To Do", priority: "Urgent", title: "Resolve server downtime and restore access logs.", assignee: "Vitor Neri", due: "8 Days", subtasks: 7, links: 3, comments: 18 },
  { id: "kb-6", column: "In Progress", priority: "High", title: "Implement role-based access control for admin panel.", assignee: "Lara Neri", due: "3 Days", subtasks: 5, links: 4, comments: 11 },
  { id: "kb-7", column: "In Progress", priority: "Medium", title: "Refactor project directory structure for clarity.", assignee: "Theo Duarte", due: "5 Days", subtasks: 3, links: 1, comments: 7 },
  { id: "kb-8", column: "In Progress", priority: "Urgent", title: "Resolve 500 errors occurring on user authentication.", assignee: "Sergio Duarte", due: "6 Days", subtasks: 8, links: 5, comments: 21 },
  { id: "kb-9", column: "In Review", priority: "Medium", title: "Add placeholder loading animations (skeleton screens).", assignee: "Raul Neri", due: "4 Days", subtasks: 4, links: 0, comments: 8 },
  { id: "kb-10", column: "In Review", priority: "Normal", title: "Improve success/error toast notification styles.", assignee: "Tomas Alves", due: "5 Days", subtasks: 1, links: 0, comments: 3 },
  { id: "kb-11", column: "In Review", priority: "High", title: "Integrate analytics dashboard with real-time API data.", assignee: "Logan Brooks", due: "3 Days", subtasks: 6, links: 3, comments: 12 },
  { id: "kb-12", column: "In Review", priority: "Medium", title: "Add pagination support to activity feed list.", assignee: "Mark Evans", due: "4 Days", subtasks: 3, links: 1, comments: 5 },
  { id: "kb-13", column: "Done", priority: "Completed", title: "Completed UI redesign for profile settings page.", assignee: "Yara Leal", due: "Completed", subtasks: 4, links: 1, comments: 3 },
  { id: "kb-14", column: "Done", priority: "Completed", title: "Launched new email notification templating system.", assignee: "Jacob Miller", due: "Completed", subtasks: 5, links: 0, comments: 2 },
];
