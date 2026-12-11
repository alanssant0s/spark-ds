import type { WorkTone } from "./types";

export type StreamEvent = {
  id: string;
  tone: WorkTone;
  label: string;
  time: string;
  author: string;
  text: string;
};

export type DetailedEvent = {
  id: string;
  icon: string;
  title: string;
  tone: WorkTone;
  label: string;
  time: string;
  author: string;
  text: string;
};

/** "Basic Activity Stream": hora já sem o prefixo "Today at". */
export const STREAM_EVENTS: readonly StreamEvent[] = [
  { id: "act-1", tone: "info", label: "Add", time: "08:05:33 am", author: "Greta Leal", text: "Added a new design asset" },
  { id: "act-2", tone: "success", label: "Update", time: "08:48:20 am", author: "Rosa Moura", text: "Updated project timeline" },
  { id: "act-3", tone: "primary", label: "Upload", time: "09:12:45 am", author: "Nicolas Leal", text: "Uploaded design guidelines PDF" },
  { id: "act-4", tone: "danger", label: "Remove", time: "09:55:02 am", author: "Gabi Leal", text: "Removed outdated document" },
  { id: "act-5", tone: "warning", label: "Comment", time: "10:34:10 am", author: "Raul Pacheco", text: "Commented on new task board" },
  { id: "act-6", tone: "success", label: "Approve", time: "11:03:22 am", author: "Rui Leal", text: "Approved budget request" },
  { id: "act-7", tone: "primary", label: "Add", time: "11:40:07 am", author: "Lina Alves", text: "Added new member to team" },
  { id: "act-8", tone: "warning", label: "Edit", time: "12:18:33 pm", author: "Milo Moura", text: "Edited task deadline" },
  { id: "act-9", tone: "danger", label: "Reject", time: "01:05:11 pm", author: "Noa Leal", text: "Rejected draft submission" },
  { id: "act-10", tone: "info", label: "Share", time: "01:43:29 pm", author: "Eva Alves", text: "Shared roadmap document" },
  { id: "act-11", tone: "success", label: "Upload", time: "02:15:50 pm", author: "Greta Leal", text: "Uploaded Q2 reports" },
  { id: "act-12", tone: "warning", label: "Edit", time: "02:52:06 pm", author: "Rosa Moura", text: "Edited team description" },
  { id: "act-13", tone: "danger", label: "Delete", time: "03:20:44 pm", author: "Nicolas Leal", text: "Deleted obsolete files" },
  { id: "act-14", tone: "success", label: "Approve", time: "03:58:00 pm", author: "Gabi Leal", text: "Approved new sprint plan" },
  { id: "act-15", tone: "primary", label: "Add", time: "04:36:18 pm", author: "Raul Pacheco", text: "Added new project brief" },
  { id: "act-16", tone: "warning", label: "Comment", time: "05:14:03 pm", author: "Rui Leal", text: "Left a note on timeline slide" },
  { id: "act-17", tone: "info", label: "Share", time: "05:49:57 pm", author: "Lina Alves", text: "Shared access to internal repo" },
  { id: "act-18", tone: "danger", label: "Remove", time: "06:30:41 pm", author: "Milo Moura", text: "Removed archived ticket" },
  { id: "act-19", tone: "primary", label: "Upload", time: "07:10:59 pm", author: "Noa Leal", text: "Uploaded team performance chart" },
  { id: "act-20", tone: "success", label: "Create", time: "07:52:14 pm", author: "Eva Alves", text: "Created a new OKR session" },
];

/** "Expended Activity Stream" (linha do tempo com ícone). */
export const DETAILED_EVENTS: readonly DetailedEvent[] = [
  { id: "exp-1", icon: "tabler:rocket", title: "New Feature Released", tone: "info", label: "Deploy", time: "Today at 3:45 PM", text: "Launched the real-time chat feature across all user accounts.", author: "Natalie Brooks" },
  { id: "exp-2", icon: "tabler:calendar-event", title: "Team Sync-Up", tone: "secondary", label: "Meeting", time: "Today at 2:00 PM", text: "Reviewed sprint progress and discussed remaining tasks with the dev team.", author: "Dora Duarte" },
  { id: "exp-3", icon: "tabler:palette", title: "UI Design Review", tone: "success", label: "Design", time: "Today at 1:15 PM", text: "Updated component spacing and colors for improved accessibility.", author: "Lina Duarte" },
  { id: "exp-4", icon: "tabler:database", title: "Database Optimization", tone: "danger", label: "Backend", time: "Today at 12:30 PM", text: "Improved DB query performance, reducing load time by 35%.", author: "Heitor Neri" },
  { id: "exp-5", icon: "tabler:user-hexagon", title: "Security Audit Completed", tone: "warning", label: "Audit", time: "Today at 11:00 AM", text: "Completed internal security audit with no critical issues found.", author: "Miguel Moura" },
  { id: "exp-6", icon: "tabler:user-plus", title: "New Team Member Joined", tone: "primary", label: "Onboarding", time: "Today at 10:15 AM", text: "Rui Moura has joined the development team as a Frontend Engineer.", author: "Miguel Leal" },
  { id: "exp-7", icon: "tabler:pencil", title: "Documentation Updated", tone: "secondary", label: "Docs", time: "Yesterday at 5:20 PM", text: "Refreshed developer documentation with updated APIs and workflows.", author: "Yasmin Pacheco" },
  { id: "exp-8", icon: "tabler:check", title: "Task Completed", tone: "success", label: "Done", time: "Yesterday at 3:10 PM", text: "Finished implementation of the email notification system.", author: "Nicolas Moura" },
];
