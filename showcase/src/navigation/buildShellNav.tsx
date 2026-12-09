import {
  Archive,
  CalendarBlank,
  ChatCircle,
  CheckCircle,
  EnvelopeSimple,
  Files,
  FolderSimple,
  GearSix,
  ChartLineUp,
  House,
  Kanban,
  ListBullets,
  ListChecks,
  NotePencil,
  PaperPlaneTilt,
  Pulse,
  Queue,
  Receipt,
  SquaresFour,
  Ticket,
  Tray,
  UsersThree,
} from "@phosphor-icons/react";
import type { AppNavItem } from "@innova/design-system";
import type { ScreenId } from "./types";

const TASK_SCREENS = new Set<ScreenId>(["tasks", "tasks-board", "tasks-list"]);
const MAIL_SCREENS = new Set<ScreenId>([
  "mailbox",
  "mailbox-inbox",
  "mailbox-sent",
  "mailbox-drafts",
]);
const TICKET_SCREENS = new Set<ScreenId>([
  "tickets",
  "tickets-queue",
  "tickets-resolved",
]);
const PROJECT_SCREENS = new Set<ScreenId>([
  "projects",
  "projects-active",
  "projects-archive",
]);

/** AppShell navigation tree for the showcase, driven by the active screen. */
export function buildShellNav(
  screen: ScreenId,
  navigate: (next: ScreenId) => void,
): AppNavItem[] {
  return [
    {
      id: "dashboard",
      label: "Home",
      section: "Principal",
      icon: <House size={18} weight="regular" />,
      active: screen === "dashboard",
      onSelect: () => navigate("dashboard"),
    },
    {
      id: "analytics",
      label: "Analytics",
      section: "Principal",
      icon: <ChartLineUp size={18} weight="regular" />,
      active: screen === "analytics",
      onSelect: () => navigate("analytics"),
    },
    {
      id: "ops",
      label: "Ops",
      section: "Principal",
      icon: <Pulse size={18} weight="regular" />,
      active: screen === "ops",
      onSelect: () => navigate("ops"),
    },
    {
      id: "records",
      label: "Registros",
      section: "Principal",
      icon: <ListChecks size={18} weight="regular" />,
      active:
        screen === "records" ||
        screen === "record-detail" ||
        screen === "record-form",
      onSelect: () => navigate("records"),
    },
    {
      id: "tasks",
      label: "Tasks",
      section: "Operação",
      icon: <Kanban size={18} weight="regular" />,
      active: TASK_SCREENS.has(screen),
      onSelect: () => navigate("tasks-board"),
      children: [
        {
          id: "tasks-board",
          label: "Board",
          icon: <SquaresFour size={16} weight="regular" />,
          active: screen === "tasks-board" || screen === "tasks",
          onSelect: () => navigate("tasks-board"),
        },
        {
          id: "tasks-list",
          label: "Lista",
          icon: <ListBullets size={16} weight="regular" />,
          active: screen === "tasks-list",
          onSelect: () => navigate("tasks-list"),
        },
      ],
    },
    {
      id: "mailbox",
      label: "Mailbox",
      section: "Operação",
      icon: <EnvelopeSimple size={18} weight="regular" />,
      active: MAIL_SCREENS.has(screen),
      onSelect: () => navigate("mailbox-inbox"),
      children: [
        {
          id: "mailbox-inbox",
          label: "Inbox",
          icon: <Tray size={16} weight="regular" />,
          active: screen === "mailbox-inbox" || screen === "mailbox",
          onSelect: () => navigate("mailbox-inbox"),
        },
        {
          id: "mailbox-sent",
          label: "Enviados",
          icon: <PaperPlaneTilt size={16} weight="regular" />,
          active: screen === "mailbox-sent",
          onSelect: () => navigate("mailbox-sent"),
        },
        {
          id: "mailbox-drafts",
          label: "Rascunhos",
          icon: <NotePencil size={16} weight="regular" />,
          active: screen === "mailbox-drafts",
          onSelect: () => navigate("mailbox-drafts"),
        },
      ],
    },
    {
      id: "chat",
      label: "Chat",
      section: "Operação",
      icon: <ChatCircle size={18} weight="regular" />,
      active: screen === "chat",
      onSelect: () => navigate("chat"),
    },
    {
      id: "tickets",
      label: "Tickets",
      section: "Operação",
      icon: <Ticket size={18} weight="regular" />,
      active: TICKET_SCREENS.has(screen),
      onSelect: () => navigate("tickets-queue"),
      children: [
        {
          id: "tickets-queue",
          label: "Fila",
          icon: <Queue size={16} weight="regular" />,
          active: screen === "tickets-queue" || screen === "tickets",
          onSelect: () => navigate("tickets-queue"),
        },
        {
          id: "tickets-resolved",
          label: "Resolvidos",
          icon: <CheckCircle size={16} weight="regular" />,
          active: screen === "tickets-resolved",
          onSelect: () => navigate("tickets-resolved"),
        },
      ],
    },
    {
      id: "files",
      label: "Files",
      section: "Operação",
      icon: <Files size={18} weight="regular" />,
      active: screen === "files",
      onSelect: () => navigate("files"),
    },
    {
      id: "projects",
      label: "Projects",
      section: "Operação",
      icon: <FolderSimple size={18} weight="regular" />,
      active: PROJECT_SCREENS.has(screen),
      onSelect: () => navigate("projects-active"),
      children: [
        {
          id: "projects-active",
          label: "Ativos",
          icon: <SquaresFour size={16} weight="regular" />,
          active: screen === "projects-active" || screen === "projects",
          onSelect: () => navigate("projects-active"),
        },
        {
          id: "projects-archive",
          label: "Arquivo",
          icon: <Archive size={16} weight="regular" />,
          active: screen === "projects-archive",
          onSelect: () => navigate("projects-archive"),
        },
      ],
    },
    {
      id: "calendar",
      label: "Calendar",
      section: "Operação",
      icon: <CalendarBlank size={18} weight="regular" />,
      active: screen === "calendar",
      onSelect: () => navigate("calendar"),
    },
    {
      id: "settings",
      label: "Settings",
      section: "Workspace",
      icon: <GearSix size={18} weight="regular" />,
      active: screen === "settings",
      onSelect: () => navigate("settings"),
    },
    {
      id: "team",
      label: "Team",
      section: "Workspace",
      icon: <UsersThree size={18} weight="regular" />,
      active: screen === "team",
      onSelect: () => navigate("team"),
    },
    {
      id: "billing",
      label: "Billing",
      section: "Workspace",
      icon: <Receipt size={18} weight="regular" />,
      active: screen === "billing",
      onSelect: () => navigate("billing"),
    },
  ];
}
