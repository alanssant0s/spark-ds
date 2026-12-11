import type { Tone } from "./types";

/** Trecho da mensagem: `strong` = negrito, `link` = link azul, `person` = nome em destaque. */
export type ActivityMessageSegment = {
  kind: "text" | "strong" | "link" | "person";
  text: string;
};

export type ActivityAction = { label: string; tone: Tone };

export type ActivityItem = {
  time: string;
  /** Nome Iconify (`tabler:*`). */
  icon: string;
  iconTone: Tone;
  message: ActivityMessageSegment[];
  actions: ActivityAction[];
  badge: { label: string; tone: Tone };
  timestamp: string;
};

export type ActivityDay = {
  date: string;
  items: ActivityItem[];
};

export const ACTIVITY_DAYS: ActivityDay[] = [
  { date: "01 Aug, 2025", items: [
      { time: "09:30 AM", icon: "tabler:user-plus", iconTone: "success", message: [{ kind: "strong", text: "New lead:" }, { kind: "text", text: " " }, { kind: "link", text: "Jonas Moura" }, { kind: "text", text: " added to the \"Enterprise\" pipeline by " }, { kind: "person", text: "Caio Farias" }, { kind: "text", text: "." }], actions: [{ label: "Follow Up", tone: "secondary" }, { label: "Log Note", tone: "primary" }], badge: { label: "Cold Lead", tone: "neutral" }, timestamp: "01 Aug, 2025, 09:30 AM" },
      { time: "10:15 AM", icon: "tabler:briefcase", iconTone: "info", message: [{ kind: "strong", text: "Deal created: " }, { kind: "text", text: "Q3 Licensing for Jonas Moura added by " }, { kind: "person", text: "Caio Farias " }, { kind: "text", text: "with value $15,000." }], actions: [{ label: "View Deal", tone: "primary" }], badge: { label: "High Priority", tone: "info" }, timestamp: "01 Aug, 2025, 10:15 AM" },
      { time: "11:45 AM", icon: "tabler:pencil", iconTone: "neutral", message: [{ kind: "strong", text: "Note added:" }, { kind: "text", text: " Client requested a 15-day extension on proposal deadline. Logged by " }, { kind: "person", text: "Estela Moura" }], actions: [{ label: "Edit Note", tone: "info" }], badge: { label: "Client Requested", tone: "warning" }, timestamp: "01 Aug, 2025, 11:45 AM" }
    ] },
  { date: "31 Jul, 2025", items: [
      { time: "03:30 PM", icon: "tabler:phone-call", iconTone: "success", message: [{ kind: "strong", text: "Call completed:" }, { kind: "text", text: " Follow-up call with " }, { kind: "strong", text: "Rita Duarte" }, { kind: "text", text: " to discuss contract renewal." }], actions: [{ label: "Call Again", tone: "success" }], badge: { label: "Follow Up Needed", tone: "warning" }, timestamp: "31 Jul, 2025, 03:30 PM" },
      { time: "01:00 PM", icon: "tabler:mail", iconTone: "danger", message: [{ kind: "strong", text: "Email: " }, { kind: "text", text: " Welcome email with demo link sent to " }, { kind: "person", text: "Marina Alves" }, { kind: "text", text: "." }], actions: [{ label: "Resend", tone: "dark" }], badge: { label: "Automated", tone: "neutral" }, timestamp: "31 Jul, 2025, 01:00 PM" }
    ] },
  { date: "30 Jul, 2025", items: [
      { time: "02:45 PM", icon: "tabler:calendar-event", iconTone: "primary", message: [{ kind: "strong", text: "Demo scheduled:" }, { kind: "text", text: " A demo was booked with " }, { kind: "strong", text: "Linda Rowe" }, { kind: "text", text: " for 02 Aug at 4:00 PM. Invite sent with Google Meet link." }], actions: [{ label: "Send Reminder", tone: "success" }], badge: { label: "Scheduled", tone: "neutral" }, timestamp: "30 Jul, 2025, 02:45 PM" },
      { time: "10:00 AM", icon: "tabler:user-circle", iconTone: "secondary", message: [{ kind: "strong", text: "Lead reassigned: " }, { kind: "text", text: " Lead " }, { kind: "strong", text: "Maya Duarte" }, { kind: "text", text: " was reassigned from Greta Duarte to " }, { kind: "strong", text: "Katia Pacheco" }, { kind: "text", text: " for better regional alignment." }], actions: [{ label: "Resend", tone: "dark" }], badge: { label: "Internal", tone: "neutral" }, timestamp: "30 Jul, 2025, 10:00 AM" }
    ] },
  { date: "29 Jul, 2025", items: [
      { time: "05:30 PM", icon: "tabler:star", iconTone: "success", message: [{ kind: "strong", text: "Lead converted:" }, { kind: "text", text: " Jacob Wells converted into customer after final proposal approval. Contract sent for signing." }], actions: [{ label: "View Client", tone: "primary" }], badge: { label: "Won", tone: "success" }, timestamp: "29 Jul, 2025, 05:30 PM" },
      { time: "11:15 AM", icon: "tabler:message", iconTone: "neutral", message: [{ kind: "strong", text: "Note added:" }, { kind: "text", text: " Added post-call notes for " }, { kind: "strong", text: "Rita Duarte" }, { kind: "text", text: " Follow-up set for next week to review proposal edits." }], actions: [], badge: { label: "Internal Note", tone: "neutral" }, timestamp: "29 Jul, 2025, 11:15 AM" }
    ] },
  { date: "27 Jul, 2025", items: [
      { time: "03:00 PM", icon: "tabler:x", iconTone: "danger", message: [{ kind: "strong", text: "Deal lost: " }, { kind: "text", text: " Deal " }, { kind: "strong", text: "IT Revamp - BetaSoft" }, { kind: "text", text: " marked as lost due to pricing mismatch. Feedback recorded." }], actions: [{ label: "Review Notes", tone: "dark" }], badge: { label: "Lost", tone: "danger" }, timestamp: "27 Jul, 2025, 03:00 PM" },
      { time: "09:20 AM", icon: "tabler:edit", iconTone: "primary", message: [{ kind: "strong", text: "Contact info updated:" }, { kind: "text", text: " Phone and email updated for " }, { kind: "strong", text: "Jessica Tran " }, { kind: "text", text: ". New contact details logged." }], actions: [], badge: { label: "Updated", tone: "neutral" }, timestamp: "27 Jul, 2025, 09:20 AM" }
    ] }
];
