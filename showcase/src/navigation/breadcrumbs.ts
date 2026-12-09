import type { BreadcrumbItem } from "@innova/design-system";
import type { Navigate, ScreenId } from "./types";

type CrumbDef = { label: string; screen?: ScreenId };

const TRAILS: Partial<Record<ScreenId, CrumbDef[]>> = {
  dashboard: [{ label: "App" }, { label: "Home" }],
  analytics: [{ label: "App", screen: "dashboard" }, { label: "Analytics" }],
  ops: [{ label: "App", screen: "dashboard" }, { label: "Ops" }],
  records: [{ label: "App", screen: "dashboard" }, { label: "Registros" }],
  "record-detail": [
    { label: "App", screen: "dashboard" },
    { label: "Registros", screen: "records" },
    { label: "Detalhe" },
  ],
  "record-form": [
    { label: "App", screen: "dashboard" },
    { label: "Registros", screen: "records" },
    { label: "Novo registro" },
  ],
  notifications: [{ label: "App", screen: "dashboard" }, { label: "Alertas" }],
  profile: [{ label: "App", screen: "dashboard" }, { label: "Perfil" }],
  settings: [{ label: "App", screen: "dashboard" }, { label: "Settings" }],
  team: [{ label: "App", screen: "dashboard" }, { label: "Team" }],
  billing: [{ label: "App", screen: "dashboard" }, { label: "Billing" }],
  tasks: [
    { label: "Operação", screen: "dashboard" },
    { label: "Tasks", screen: "tasks-board" },
    { label: "Visão geral" },
  ],
  "tasks-board": [
    { label: "Operação", screen: "dashboard" },
    { label: "Tasks", screen: "tasks-board" },
    { label: "Board" },
  ],
  "tasks-list": [
    { label: "Operação", screen: "dashboard" },
    { label: "Tasks", screen: "tasks-board" },
    { label: "Lista" },
  ],
  calendar: [{ label: "Operação", screen: "dashboard" }, { label: "Calendar" }],
  mailbox: [
    { label: "Operação", screen: "dashboard" },
    { label: "Mailbox", screen: "mailbox-inbox" },
  ],
  "mailbox-inbox": [
    { label: "Operação", screen: "dashboard" },
    { label: "Mailbox", screen: "mailbox-inbox" },
    { label: "Inbox" },
  ],
  "mailbox-sent": [
    { label: "Operação", screen: "dashboard" },
    { label: "Mailbox", screen: "mailbox-inbox" },
    { label: "Enviados" },
  ],
  "mailbox-drafts": [
    { label: "Operação", screen: "dashboard" },
    { label: "Mailbox", screen: "mailbox-inbox" },
    { label: "Rascunhos" },
  ],
  chat: [{ label: "Operação", screen: "dashboard" }, { label: "Chat" }],
  tickets: [
    { label: "Operação", screen: "dashboard" },
    { label: "Tickets", screen: "tickets-queue" },
  ],
  "tickets-queue": [
    { label: "Operação", screen: "dashboard" },
    { label: "Tickets", screen: "tickets-queue" },
    { label: "Fila" },
  ],
  "tickets-resolved": [
    { label: "Operação", screen: "dashboard" },
    { label: "Tickets", screen: "tickets-queue" },
    { label: "Resolvidos" },
  ],
  files: [{ label: "Operação", screen: "dashboard" }, { label: "Files" }],
  projects: [
    { label: "Operação", screen: "dashboard" },
    { label: "Projects", screen: "projects-active" },
  ],
  "projects-active": [
    { label: "Operação", screen: "dashboard" },
    { label: "Projects", screen: "projects-active" },
    { label: "Ativos" },
  ],
  "projects-archive": [
    { label: "Operação", screen: "dashboard" },
    { label: "Projects", screen: "projects-active" },
    { label: "Arquivo" },
  ],
  empty: [{ label: "System" }, { label: "Empty" }],
};

export function breadcrumbsForScreen(
  screen: ScreenId,
  navigate: Navigate,
): BreadcrumbItem[] {
  const trail = TRAILS[screen];
  if (!trail) return [];

  return trail.map((crumb, index) => {
    const isLast = index === trail.length - 1;
    return {
      label: crumb.label,
      onClick:
        !isLast && crumb.screen
          ? () => navigate(crumb.screen as ScreenId)
          : undefined,
    };
  });
}
