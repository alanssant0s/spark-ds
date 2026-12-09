import { showcaseAreaForScreen } from "./areas";
import type { ScreenId } from "./types";

const ALL_SCREEN_IDS = new Set<ScreenId>([
  "landing",
  "store",
  "components",
  "login",
  "signup",
  "forgot",
  "check-email",
  "reset",
  "lock",
  "verify",
  "invite",
  "two-factor",
  "dashboard",
  "analytics",
  "ops",
  "records",
  "record-detail",
  "record-form",
  "notifications",
  "profile",
  "settings",
  "team",
  "billing",
  "tasks",
  "tasks-board",
  "tasks-list",
  "calendar",
  "mailbox",
  "mailbox-inbox",
  "mailbox-sent",
  "mailbox-drafts",
  "chat",
  "tickets",
  "tickets-queue",
  "tickets-resolved",
  "files",
  "projects",
  "projects-active",
  "projects-archive",
  "not-found",
  "forbidden",
  "server-error",
  "maintenance",
  "offline",
  "session-expired",
  "coming-soon",
  "empty",
  "loading",
]);

function isScreenId(value: string): value is ScreenId {
  return ALL_SCREEN_IDS.has(value as ScreenId);
}

/** Path público: `/app/dashboard`, `/auth/login`, `/marketing/landing`, … */
export function pathForScreen(screen: ScreenId): string {
  const area = showcaseAreaForScreen(screen);
  return `/${area}/${screen}`;
}

export function screenFromPath(pathname: string): ScreenId | null {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  if (cleaned === "/" || cleaned === "") return "landing";

  const parts = cleaned.split("/").filter(Boolean);
  if (parts.length === 1 && isScreenId(parts[0])) {
    return parts[0];
  }

  if (parts.length >= 2) {
    const [, screenPart] = parts;
    if (isScreenId(screenPart)) return screenPart;
  }

  return null;
}

export function readScreenFromLocation(
  location: Pick<Location, "pathname"> = window.location,
): ScreenId {
  return screenFromPath(location.pathname) ?? "landing";
}

export function writeScreenToHistory(
  screen: ScreenId,
  mode: "push" | "replace" = "push",
): void {
  const nextPath = pathForScreen(screen);
  const search = window.location.search;
  const nextUrl = `${nextPath}${search}`;
  if (`${window.location.pathname}${window.location.search}` === nextUrl) return;

  const state = { screen };
  if (mode === "replace") {
    window.history.replaceState(state, "", nextUrl);
  } else {
    window.history.pushState(state, "", nextUrl);
  }
}
