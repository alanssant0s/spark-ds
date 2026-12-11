import type { AvatarTone } from "./people";

export type TicketPriority = "Low" | "Medium" | "High" | "Urgent";
export type TicketStatus = "Open" | "Pending" | "In Progress" | "Resolved" | "Closed" | "Escalated";

export type Ticket = {
  id: string;
  requester: string;
  subject: string;
  agent: string;
  priority: TicketPriority;
  priorityTone: AvatarTone;
  status: TicketStatus;
  statusTone: AvatarTone;
  createdDate: string;
  createdTime: string;
  dueDate: string;
};

export type TicketStat = {
  id: string;
  icon: string;
  value: string;
  /** Sufixo pequeno ao lado do valor (ex.: "hrs"). */
  unit?: string;
  delta: string;
  /** Seta ao lado do delta (o último card do tema não tem). */
  deltaArrow?: { direction: "up" | "down"; tone: AvatarTone };
  label: string;
};

export const TICKET_STATS: TicketStat[] = [
  { id: "open", icon: "tabler:ticket", value: "148", delta: "+3%", deltaArrow: { direction: "up", tone: "success" }, label: "Open Tickets" },
  { id: "resolved", icon: "tabler:circle-check", value: "1,289", delta: "+12%", deltaArrow: { direction: "up", tone: "success" }, label: "Resolved Tickets" },
  { id: "pending", icon: "tabler:hourglass", value: "93", delta: "-2.1%", deltaArrow: { direction: "down", tone: "danger" }, label: "Pending Tickets" },
  { id: "escalated", icon: "tabler:alert-circle", value: "25", delta: "+1.8%", deltaArrow: { direction: "up", tone: "warning" }, label: "Escalated Tickets" },
  { id: "response", icon: "tabler:clock", value: "8.4", unit: "hrs", delta: "+0.5%", label: "Average Response Time" },
];

export const TICKET_STATUS_OPTIONS: TicketStatus[] = ["Open", "Pending", "In Progress", "Resolved", "Closed", "Escalated"];
export const TICKET_PRIORITY_OPTIONS: TicketPriority[] = ["Low", "Medium", "High", "Urgent"];

export const TICKETS: Ticket[] = [
  { id: "#SUP-2451", requester: "Nara Moura", subject: "Unable to login with 2FA", agent: "Fran Leal", priority: "High", priorityTone: "danger", status: "Pending", statusTone: "warning", createdDate: "04 Aug, 2025", createdTime: "11:30 AM", dueDate: "08 Aug, 2025" },
  { id: "#SUP-2517", requester: "Rita Pacheco", subject: "Cannot upload profile image", agent: "Caio Farias", priority: "Medium", priorityTone: "warning", status: "In Progress", statusTone: "info", createdDate: "05 Aug, 2025", createdTime: "2:05 PM", dueDate: "10 Aug, 2025" },
  { id: "#SUP-2518", requester: "Iara Leal", subject: "Incorrect invoice total shown", agent: "Luiz Moura", priority: "High", priorityTone: "danger", status: "Pending", statusTone: "warning", createdDate: "05 Aug, 2025", createdTime: "10:42 AM", dueDate: "07 Aug, 2025" },
  { id: "#SUP-2519", requester: "Raul Alves", subject: "Website not loading on Safari", agent: "Jessica Hughes", priority: "Low", priorityTone: "success", status: "Resolved", statusTone: "success", createdDate: "04 Aug, 2025", createdTime: "6:20 PM", dueDate: "06 Aug, 2025" },
  { id: "#SUP-2520", requester: "Gael Neri", subject: "Cannot change account email", agent: "Fran Leal", priority: "Medium", priorityTone: "warning", status: "In Progress", statusTone: "info", createdDate: "03 Aug, 2025", createdTime: "9:50 AM", dueDate: "08 Aug, 2025" },
  { id: "#SUP-2521", requester: "Nara Pacheco", subject: "Can't access dashboard after update", agent: "Nara Duarte", priority: "High", priorityTone: "danger", status: "Escalated", statusTone: "danger", createdDate: "05 Aug, 2025", createdTime: "7:45 AM", dueDate: "06 Aug, 2025" },
  { id: "#SUP-2522", requester: "Rita Farias", subject: "Feature request: export as PDF", agent: "Nina Duarte", priority: "Low", priorityTone: "primary", status: "Closed", statusTone: "secondary", createdDate: "01 Aug, 2025", createdTime: "4:10 PM", dueDate: "05 Aug, 2025" },
  { id: "#SUP-2523", requester: "Zeca Neri", subject: "App freezes when uploading files", agent: "Beto Moura", priority: "High", priorityTone: "danger", status: "Pending", statusTone: "warning", createdDate: "05 Aug, 2025", createdTime: "1:20 PM", dueDate: "09 Aug, 2025" },
  { id: "#SUP-2524", requester: "Iara Alves", subject: "Missing transaction history", agent: "Vitor Moura", priority: "Medium", priorityTone: "warning", status: "In Progress", statusTone: "info", createdDate: "04 Aug, 2025", createdTime: "4:30 PM", dueDate: "08 Aug, 2025" },
  { id: "#SUP-2525", requester: "Paulo Moura", subject: "Feedback form submission error", agent: "Yasmin Pacheco", priority: "Low", priorityTone: "success", status: "Resolved", statusTone: "success", createdDate: "03 Aug, 2025", createdTime: "12:00 PM", dueDate: "06 Aug, 2025" },
  { id: "#SUP-2526", requester: "Caio Moura", subject: "Can't generate report summary", agent: "Kael Moura", priority: "High", priorityTone: "danger", status: "Escalated", statusTone: "danger", createdDate: "05 Aug, 2025", createdTime: "8:50 AM", dueDate: "07 Aug, 2025" },
  { id: "#SUP-2527", requester: "Helena Duarte", subject: "Feature request: Dark mode toggle", agent: "Fran Leal", priority: "Low", priorityTone: "primary", status: "Closed", statusTone: "secondary", createdDate: "02 Aug, 2025", createdTime: "5:25 PM", dueDate: "06 Aug, 2025" },
];

export type TicketActivity = {
  id: string;
  when: string;
  title: string;
  description: string;
  author: string;
  tone: AvatarTone;
};

export type TicketDetail = {
  ticket: Ticket;
  description: string;
  tags: string[];
  /** Mais recente primeiro, como no tema. */
  activity: TicketActivity[];
};

export const TICKET_DETAIL: TicketDetail = {
  ticket: TICKETS[7],
  description:
    "When trying to upload files through the project form, the application becomes unresponsive after selecting a file larger than 5MB. This issue occurs consistently across browsers. Please investigate and apply a fix.",
  tags: ["Upload", "Performance", "UI Bug"],
  activity: [
    { id: "a1", when: "Just Now", title: "Ticket Resolved", description: "Agent closed the ticket after applying a patch for the file upload freeze issue.", author: "Beto Moura", tone: "success" },
    { id: "a2", when: "10:00 AM, Tuesday", title: "Status Changed to \"In Progress\"", description: "Ticket was picked up by the assigned agent for investigation.", author: "Beto Moura", tone: "info" },
    { id: "a3", when: "Yesterday, 3:15 PM", title: "User Comment Added", description: "User emphasized urgency due to impact on production file uploads.", author: "Zeca Neri", tone: "warning" },
    { id: "a4", when: "02 Aug, 2025 - 3:00 PM", title: "Ticket Created", description: "Ticket submitted regarding the app freezing on file upload.", author: "Zeca Neri", tone: "danger" },
  ],
};
