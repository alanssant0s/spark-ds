import type { Area, ScreenId } from "./types";

export type ScreenItem = { id: ScreenId; label: string; group?: string };

export const AREA_SCREENS: Record<Area, ScreenItem[]> = {
  marketing: [
    { id: "landing", label: "Landing" },
    { id: "store", label: "Store" },
    { id: "components", label: "Components" },
  ],
  auth: [
    { id: "login", label: "Login" },
    { id: "signup", label: "Signup" },
    { id: "forgot", label: "Forgot" },
    { id: "check-email", label: "Check email" },
    { id: "reset", label: "Reset" },
    { id: "lock", label: "Lock" },
    { id: "verify", label: "Verify" },
    { id: "invite", label: "Invite" },
    { id: "two-factor", label: "2FA" },
  ],
  app: [
    { id: "dashboard", label: "Dashboard", group: "Core" },
    { id: "analytics", label: "Analytics", group: "Core" },
    { id: "ops", label: "Ops", group: "Core" },
    { id: "records", label: "Registros", group: "Core" },
    { id: "record-detail", label: "Detalhe", group: "Core" },
    { id: "record-form", label: "Form", group: "Core" },
    { id: "notifications", label: "Alertas", group: "Core" },
    { id: "profile", label: "Perfil", group: "Core" },
    { id: "settings", label: "Settings", group: "Core" },
    { id: "team", label: "Team", group: "Core" },
    { id: "billing", label: "Billing", group: "Core" },
  ],
  apps: [
    { id: "tasks-board", label: "Tasks · Board", group: "Módulos" },
    { id: "tasks-list", label: "Tasks · Lista", group: "Módulos" },
    { id: "calendar", label: "Calendar", group: "Módulos" },
    { id: "mailbox-inbox", label: "Mail · Inbox", group: "Módulos" },
    { id: "mailbox-sent", label: "Mail · Enviados", group: "Módulos" },
    { id: "mailbox-drafts", label: "Mail · Rascunhos", group: "Módulos" },
    { id: "chat", label: "Chat", group: "Módulos" },
    { id: "tickets-queue", label: "Tickets · Fila", group: "Módulos" },
    { id: "tickets-resolved", label: "Tickets · Resolvidos", group: "Módulos" },
    { id: "files", label: "Files", group: "Módulos" },
    { id: "projects-active", label: "Projects · Ativos", group: "Módulos" },
    { id: "projects-archive", label: "Projects · Arquivo", group: "Módulos" },
  ],
  system: [
    { id: "not-found", label: "404" },
    { id: "forbidden", label: "403" },
    { id: "server-error", label: "500" },
    { id: "maintenance", label: "503" },
    { id: "offline", label: "Offline" },
    { id: "session-expired", label: "Session" },
    { id: "coming-soon", label: "Soon" },
    { id: "empty", label: "Empty" },
    { id: "loading", label: "Loading" },
  ],
};

/** App + módulos no mesmo shell — lista estável na chrome. */
export const PRODUCT_SCREENS: ScreenItem[] = [
  ...AREA_SCREENS.app,
  ...AREA_SCREENS.apps,
];

export const APP_SHELL_SCREENS = new Set<ScreenId>([
  ...PRODUCT_SCREENS.map((item) => item.id),
  "tasks",
  "mailbox",
  "tickets",
  "projects",
  "empty",
]);

/** Nested module screens still belong to the App showcase tab. */
const NESTED_APP_SCREENS = new Set<ScreenId>([
  "tasks",
  "tasks-board",
  "tasks-list",
  "mailbox",
  "mailbox-inbox",
  "mailbox-sent",
  "mailbox-drafts",
  "tickets",
  "tickets-queue",
  "tickets-resolved",
  "projects",
  "projects-active",
  "projects-archive",
]);

/** Abas do showcase: Apps some e vira “App”. */
export const SHOWCASE_AREAS: { id: Area; label: string }[] = [
  { id: "marketing", label: "Marketing" },
  { id: "auth", label: "Auth" },
  { id: "app", label: "App" },
  { id: "system", label: "System" },
];

export function areaForScreen(screen: ScreenId): Area {
  if (NESTED_APP_SCREENS.has(screen)) return "apps";
  for (const [area, items] of Object.entries(AREA_SCREENS) as [Area, ScreenItem[]][]) {
    if (items.some((item) => item.id === screen)) return area;
  }
  return "marketing";
}

/** Apps herda o tab “App” pra highlight não saltar. */
export function showcaseAreaForScreen(screen: ScreenId): Area {
  const area = areaForScreen(screen);
  return area === "apps" ? "app" : area;
}

export function screensForShowcaseArea(area: Area): ScreenItem[] {
  if (area === "app" || area === "apps") return PRODUCT_SCREENS;
  return AREA_SCREENS[area];
}

export function defaultScreenForArea(area: Area): ScreenId {
  if (area === "apps") return AREA_SCREENS.apps[0].id;
  return AREA_SCREENS[area][0].id;
}
