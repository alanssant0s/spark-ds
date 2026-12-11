import type { BadgeTone } from "@ds";

/** Nó de uma lista ordenável aninhada. Um nó com `header` vira cabeçalho de grupo (ícone + título + badge). */
export type SortableNode = {
  id: string;
  label: string;
  /** Ícone Iconify (`tabler:check`) mostrado antes do texto. */
  icon?: string;
  /** Presente apenas em nós de grupo (cartões "with Icons"). */
  header?: { icon: string; badge?: { label: string; tone: BadgeTone } };
  children?: SortableNode[];
};

const leaf = (id: string, label: string, icon?: string): SortableNode => ({ id, label, icon });

export const NESTED_PHASES: SortableNode[] = [
  leaf("design", "Design Phase"),
  {
    id: "development",
    label: "Development Phase",
    children: [
      leaf("frontend", "Frontend Implementation"),
      {
        id: "backend",
        label: "Backend API Setup",
        children: [leaf("auth", "Authentication Module"), leaf("schema", "Database Schema")],
      },
    ],
  },
  {
    id: "testing",
    label: "Testing Phase",
    children: [leaf("unit", "Unit Tests"), leaf("integration", "Integration Tests")],
  },
];

export const HANDLE_PROJECT: SortableNode[] = [
  {
    id: "alpha",
    label: "Project Alpha",
    children: [
      leaf("alpha-design", "Design Phase"),
      {
        id: "alpha-dev",
        label: "Development Phase",
        children: [
          leaf("alpha-fe", "Frontend Module"),
          leaf("alpha-be", "Backend Module"),
          leaf("alpha-api", "API Integration"),
          leaf("alpha-unit", "Unit Testing"),
        ],
      },
      leaf("alpha-qa", "QA Review"),
      leaf("alpha-deploy", "Deployment"),
    ],
  },
];

export const ICON_GROUPS: SortableNode[] = [
  {
    id: "tasks",
    label: "Tasks",
    header: { icon: "tabler:layout-kanban" },
    children: [
      leaf("todo", "To Do", "tabler:check"),
      leaf("in-progress", "In Progress", "tabler:info-circle"),
      leaf("completed", "Completed", "tabler:circle-check"),
    ],
  },
  {
    id: "milestones",
    label: "Milestones",
    header: { icon: "tabler:flag" },
    children: [
      leaf("kickoff", "Project Kickoff", "tabler:flag"),
      leaf("phase-1", "Phase 1 Completion", "tabler:flag"),
      leaf("delivery", "Final Delivery", "tabler:flag"),
    ],
  },
  {
    id: "teams",
    label: "Teams",
    header: { icon: "tabler:users" },
    children: [
      leaf("dev-team", "Development Team", "tabler:user"),
      leaf("design-team", "Design Team", "tabler:user"),
      leaf("qa-team", "QA Team", "tabler:user"),
    ],
  },
];

export const LABELED_GROUPS: SortableNode[] = [
  {
    id: "strategy",
    label: "Strategy",
    header: { icon: "tabler:layout-kanban", badge: { label: "Phase A", tone: "primary" } },
    children: [
      leaf("research", "Research Topics", "tabler:check"),
      leaf("analysis", "Analysis in Progress", "tabler:info-circle"),
      leaf("insights", "Insights Approved", "tabler:circle-check"),
    ],
  },
  {
    id: "deliverables",
    label: "Key Deliverables",
    header: { icon: "tabler:flag", badge: { label: "Phase B", tone: "primary" } },
    children: [
      leaf("draft", "Initial Draft Release", "tabler:flag"),
      leaf("user-testing", "User Testing Round", "tabler:flag"),
      leaf("launch", "Final Launch", "tabler:flag"),
    ],
  },
  {
    id: "departments",
    label: "Departments",
    header: { icon: "tabler:users", badge: { label: "Phase c", tone: "success" } },
    children: [
      leaf("engineering", "Engineering Unit", "tabler:user"),
      leaf("creative", "Creative Studio", "tabler:user"),
      leaf("quality", "Quality Assurance", "tabler:user"),
    ],
  },
];
