import type { ActivityEntry, CommentNode, ProjectFile, WorkTone } from "./types";

/** Metadados do projeto exibido em "View Project". */
export type ProjectOverview = {
  name: string;
  updated: string;
  status: string;
  statusTone: WorkTone;
  descriptionParagraphs: readonly string[];
  facts: readonly { label: string; value: string }[];
};

export const PROJECT_OVERVIEW: ProjectOverview = {
  name: "Starbucks - AI Analytics Dashboard",
  updated: "Updated 5 minutes ago",
  status: "In Progress",
  statusTone: "success",
  descriptionParagraphs: [
    "This dashboard provides AI-powered insights and analytics for Starbucks business data. It includes sales performance, customer behavior, and predictive trends to assist in data-driven decision-making.",
    "Customizable reports and role-based dashboards ensure relevant insights for marketing teams, financial analysts, and executive decision-makers. The system is built with scalability and responsiveness in mind, supporting both desktop and mobile views for seamless access.",
  ],
  facts: [
    { label: "Created Date:", value: "March 15, 2025" },
    { label: "Deadline:", value: "June 30, 2025" },
    { label: "Created By:", value: "Breno Moura" },
    { label: "Client Name:", value: "Starbucks Corporation" },
  ],
};

export const PROJECT_STATUS_OPTIONS = ["On Track", "Delayed", "At Risk", "Completed"] as const;

export const PROJECT_FILES: readonly ProjectFile[] = [
  { name: "Project-Brief.pdf", size: "2.1MB", kind: "document" },
  { name: "Team-Intro.mp3", size: "5.6MB", kind: "audio" },
  { name: "UI-Kit.zip", size: "42MB", kind: "archive" },
  { name: "Brand-Logo.png", size: "1.2MB", kind: "image" },
  { name: "Promo-Video.mp4", size: "78MB", kind: "video" },
  { name: "dashboard-config.json", size: "524KB", kind: "code" },
];

/** Comentários do projeto, com respostas aninhadas (mesmo conteúdo do tema). */
export const PROJECT_COMMENTS: readonly CommentNode[] = [
  {
    id: "c1",
    author: "Miguel Moura",
    postedAt: "15 Apr 2025 · 09:20AM",
    body: "Customers are reporting that the checkout page freezes after submitting their payment information.",
    replies: [
      {
        id: "c1-1",
        author: "Anita Pacheco",
        postedAt: "15 Apr 2025 · 11:47AM",
        body: "That might be caused by the third-party payment gateway. I recommend testing in incognito mode and checking for any JS errors in the console.",
      },
      {
        id: "c1-2",
        author: "Miguel Pacheco",
        postedAt: "16 Apr 2025 · 10:15AM",
        body: "We’ve noticed this issue before when the CDN cache hasn't been cleared properly. Try purging the cache and reloading the page.",
      },
    ],
  },
  {
    id: "c2",
    author: "Pia Moura",
    postedAt: "14 Apr 2025 · 04:15PM",
    body: "You can also clear the browser cache or try a different browser. We had a similar issue with Chrome extensions interfering before.",
  },
  {
    id: "c3",
    author: "Anita Pacheco",
    postedAt: "16 Apr 2025 · 08:04AM",
    body: "has been updated. We're actively monitoring and will release a patch within 24 hours.",
    linkLabel: "System Status Page",
    replies: [
      {
        id: "c3-1",
        author: "Pia Moura",
        postedAt: "16 Apr 2025 · 08:30AM",
        body: "Thanks for the update! We'll notify the customers and let them know the issue is being resolved.",
      },
    ],
  },
];

/** Comentários da página de detalhes da tarefa (subconjunto do tema). */
export const TASK_COMMENTS: readonly CommentNode[] = PROJECT_COMMENTS.filter((comment) => comment.id !== "c1");

export const PROJECT_COMMENT_COUNT = 15;

export type ProjectTaskItem = {
  id: string;
  title: string;
  assignee: string;
  status: string;
  statusTone: WorkTone;
  due: string;
  subtasks: string;
  comments: number;
  done: boolean;
};

/** Aba "Task List" de View Project. */
export const PROJECT_TASKS: readonly ProjectTaskItem[] = [
  { id: "pt1", title: "Finalize monthly performance report", assignee: "Tomas Moura", status: "Completed", statusTone: "success", due: "Yesterday", subtasks: "7/7", comments: 12, done: true },
  { id: "pt2", title: "Design wireframes for new onboarding flow", assignee: "Denis Moura", status: "Delayed", statusTone: "danger", due: "Tomorrow", subtasks: "2/5", comments: 7, done: false },
  { id: "pt3", title: "Update customer segmentation dashboard", assignee: "Nina Pacheco", status: "Pending", statusTone: "primary", due: "Friday", subtasks: "0/4", comments: 3, done: false },
  { id: "pt4", title: "Conduct competitor analysis report", assignee: "Fabio Moura", status: "In Progress", statusTone: "warning", due: "Next Week", subtasks: "1/6", comments: 5, done: false },
  { id: "pt5", title: "Implement API for mobile integration", assignee: "Bruno Pacheco", status: "Review", statusTone: "info", due: "Today", subtasks: "6/6", comments: 10, done: false },
  { id: "pt6", title: "QA testing for billing module", assignee: "Nara Neri", status: "In Progress", statusTone: "warning", due: "Monday", subtasks: "4/8", comments: 14, done: false },
  { id: "pt7", title: "Schedule product roadmap presentation", assignee: "Ines Pacheco", status: "Planned", statusTone: "secondary", due: "Next Month", subtasks: "0/1", comments: 0, done: false },
];

/** Aba "Activity" (compartilhada com a tarefa). */
export const RECENT_ACTIVITY: readonly ActivityEntry[] = [
  { id: "a1", author: "Noa Alves", text: "uploaded a revised contract file.", when: "Today 10:15 am - 24 Apr, 2025", relative: "5m ago" },
  { id: "a2", author: "Iara Leal", text: "commented on your design update.", when: "Today 8:00 am - 24 Apr, 2025", relative: "2h ago" },
  { id: "a3", author: "Nara Farias", text: "completed the feedback review.", when: "Yesterday 6:10 pm - 23 Apr, 2025", relative: "16h ago" },
  { id: "a4", author: "Miguel Leal", text: "shared a link in the marketing group chat.", when: "Yesterday 3:25 pm - 23 Apr, 2025", relative: "19h ago", linkLabel: "View" },
  {
    id: "a5",
    author: "Vitor Leal",
    text: "sent you a private message.",
    when: "2 days ago 11:45 am - 22 Apr, 2025",
    relative: "30h ago",
    quote: "“Let’s sync up on the product roadmap tomorrow afternoon, does 2 PM work for you?”",
  },
];

/** Detalhes de uma tarefa em "Task Details". */
export type TaskOverview = {
  title: string;
  updated: string;
  status: string;
  statusTone: WorkTone;
  descriptionParagraphs: readonly string[];
  createdDate: string;
  dueDate: string;
  assignedTo: string;
  priority: string;
};

export const TASK_OVERVIEW: TaskOverview = {
  title: "Complete Presentation Slides for Meeting",
  updated: "Updated 10 minutes ago",
  status: "New",
  statusTone: "warning",
  descriptionParagraphs: [
    "Prepare and finalize the presentation slides for the upcoming business strategy meeting. Include sections for overview, KPIs, and next quarter goals to ensure clarity and alignment.",
    "The task requires coordination with the marketing and finance teams for data verification. Final review and approval must be completed before the meeting date.",
  ],
  createdDate: "May 9, 2025",
  dueDate: "Today",
  assignedTo: "Cruise +2 Members",
  priority: "High",
};

export const TASK_STATUS_OPTIONS = ["New", "In Progress", "On Hold", "Completed"] as const;

/** Time reduzido e arquivos da barra lateral de uma tarefa. */
export const TASK_TEAM_IDS: readonly string[] = ["ava-brooks", "liam-carter", "olivia-reed", "daniel-craig"];
export const TASK_FILES: readonly ProjectFile[] = PROJECT_FILES.slice(0, 2);

/** Opções do formulário "Create Task". */
export const TASK_FORM_MEMBERS = ["Cruise", "Maria", "Chris", "Alex"] as const;
export const TASK_FORM_PRIORITIES = ["High", "Medium", "Low"] as const;
export const TASK_FORM_STATUSES = ["New", "In Progress", "On Hold", "Completed"] as const;
