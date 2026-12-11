import type { AvatarTone } from "./people";

/** Data de referência fixa (o tema usa "agora" do navegador). */
export const CALENDAR_REFERENCE_DATE = "2026-12-10T09:00";

export type CalendarEvent = {
  id: string;
  title: string;
  /** Data-hora local sem fuso (`YYYY-MM-DDTHH:mm`). */
  start: string;
  end: string;
  allDay?: boolean;
  tone: AvatarTone;
};

export const CALENDAR_EVENTS: CalendarEvent[] = [
  { id: "e1", title: "Interview - Backend Engineer", start: "2026-12-10T00:00", end: "2026-12-10T00:00", allDay: true, tone: "primary" },
  { id: "e2", title: "Design Sprint Planning", start: "2026-12-10T13:26", end: "2026-12-10T14:33", tone: "info" },
  { id: "e3", title: "Project Kick-off Meeting", start: "2026-12-10T20:06", end: "2026-12-11T07:13", tone: "secondary" },
  { id: "e4", title: "UI/UX Design Review", start: "2026-12-11T18:20", end: "2026-12-12T11:00", tone: "warning" },
  { id: "e5", title: "Code Review - Frontend", start: "2026-12-12T16:33", end: "2026-12-12T22:06", tone: "success" },
  { id: "e6", title: "Team Stand-up Meeting", start: "2026-12-14T07:26", end: "2026-12-14T08:50", tone: "secondary" },
  { id: "e7", title: "Client Presentation Prep", start: "2026-12-24T06:20", end: "2026-12-25T10:06", tone: "danger" },
  { id: "e8", title: "Backend API Integration", start: "2027-01-07T07:26", end: "2027-01-08T11:13", tone: "dark" },
];

export type ExternalEvent = { title: string; tone: AvatarTone };

export const EXTERNAL_EVENTS: ExternalEvent[] = [
  { title: "Design Review", tone: "primary" },
  { title: "Marketing Strategy", tone: "secondary" },
  { title: "Sales Demo", tone: "success" },
  { title: "Deadline Submission", tone: "danger" },
  { title: "Training Session", tone: "info" },
  { title: "Budget Review", tone: "warning" },
  { title: "Board Meeting", tone: "dark" },
];

export const CALENDAR_TONE_OPTIONS: Array<{ value: AvatarTone; label: string }> = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "success", label: "Success" },
  { value: "info", label: "Info" },
  { value: "warning", label: "Warning" },
  { value: "danger", label: "Danger" },
  { value: "dark", label: "Dark" },
];
