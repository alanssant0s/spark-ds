import type { RouteMap } from "@/routes/types";

export const routes: RouteMap = {
  "apps-projects-grid": { load: () => import("./ProjectsGridScreen") },
  "apps-projects-list": { load: () => import("./ProjectsListScreen") },
  "apps-projects-details": { load: () => import("./ProjectDetailsScreen") },
  "apps-projects-kanban": { load: () => import("./KanbanScreen") },
  "apps-projects-team-board": { load: () => import("./TeamBoardScreen") },
  "apps-projects-activity": { load: () => import("./ActivityScreen") },
  "apps-task-list": { load: () => import("./TaskListScreen") },
  "apps-task-details": { load: () => import("./TaskDetailsScreen") },
  "apps-task-create": { load: () => import("./TaskCreateScreen") },
  "apps-todo": { load: () => import("./TodoScreen") },
  "apps-pin-board": { load: () => import("./PinBoardScreen") },
  "apps-vote-list": { load: () => import("./VoteListScreen") },
  "apps-issue-tracker": { load: () => import("./IssueTrackerScreen") },
};
