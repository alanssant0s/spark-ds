/** Dados da página `pages-timeline`. */

export type TimelineTone = "primary" | "danger" | "warning" | "info" | "secondary";

/** Aparência do marcador de cada variação do cartão. */
export type TimelineMarker =
  | { kind: "dot"; tone: TimelineTone }
  | { kind: "icon-solid"; tone: TimelineTone; icon: string }
  | { kind: "icon-soft"; tone: TimelineTone; icon: string }
  | { kind: "icon-dashed"; icon: string }
  | { kind: "avatar"; name: string };

export type TimelineEntryData = {
  id: string;
  /** Texto de tempo na coluna da esquerda. Ausente na variação com usuários. */
  time?: string;
  title: string;
  description: string;
  author: string;
  marker: TimelineMarker;
};

export type TimelineSection = {
  id: string;
  title: string;
  entries: TimelineEntryData[];
};

export const TIMELINE_SECTIONS: readonly TimelineSection[] = [
  {
    id: "basic",
    title: "Basic Timeline",
    entries: [
      {
        id: "stand-up",
        time: "Just Now",
        title: "Weekly Stand-Up Meeting",
        description: "Team members shared updates, discussed blockers, and aligned on weekly goals.",
        author: "Rita Alves",
        marker: { kind: "dot", tone: "primary" },
      },
      {
        id: "kickoff",
        time: "10:00 AM, Tuesday",
        title: "Project Kickoff",
        description: "Introduced project scope, goals, and assigned initial roles to team members.",
        author: "Beto Alves",
        marker: { kind: "dot", tone: "danger" },
      },
      {
        id: "design-review",
        time: "Yesterday, 3:15 PM",
        title: "Design Review",
        description: "Reviewed initial UI mockups and gathered feedback for the next design iteration.",
        author: "Caio Pacheco",
        marker: { kind: "dot", tone: "warning" },
      },
      {
        id: "client-feedback",
        time: "Monday, 1:00 PM",
        title: "Client Feedback Session",
        description: "Discussed client feedback and agreed on key changes for the next sprint.",
        author: "Dora Farias",
        marker: { kind: "dot", tone: "info" },
      },
      {
        id: "deployment",
        time: "Last Friday, 4:30 PM",
        title: "Code Deployment",
        description: "Successfully deployed the latest build to the staging environment.",
        author: "Ursula Neri",
        marker: { kind: "dot", tone: "secondary" },
      },
    ],
  },
  {
    id: "icons",
    title: "Timeline with Icons",
    entries: [
      {
        id: "bug-fix",
        time: "5 mins ago",
        title: "Bug Fix Deployed",
        description: "Resolved a critical login issue affecting mobile users.",
        author: "Celia Moura",
        marker: { kind: "icon-solid", tone: "primary", icon: "tabler:bug" },
      },
      {
        id: "marketing-call",
        time: "Today, 9:00 AM",
        title: "Marketing Strategy Call",
        description: "Outlined Q2 goals and content plan for the product launch campaign.",
        author: "Fabio Moura",
        marker: { kind: "icon-soft", tone: "danger", icon: "tabler:phone-call" },
      },
      {
        id: "feature-planning",
        time: "Yesterday, 4:45 PM",
        title: "Feature Planning Session",
        description: "Prioritized new features for the upcoming release based on user feedback.",
        author: "Hugo Leal",
        marker: { kind: "icon-solid", tone: "warning", icon: "tabler:copy" },
      },
      {
        id: "ui-enhancements",
        time: "Tuesday, 11:30 AM",
        title: "UI Enhancements Pushed",
        description: "Improved dashboard responsiveness and added dark mode support.",
        author: "Eli Alves",
        marker: { kind: "icon-soft", tone: "info", icon: "tabler:dashboard" },
      },
      {
        id: "security-audit",
        time: "Last Thursday, 2:20 PM",
        title: "Security Audit Completed",
        description: "Reviewed backend API endpoints and applied new encryption standards.",
        author: "Tais Duarte",
        marker: { kind: "icon-solid", tone: "secondary", icon: "tabler:shield-lock" },
      },
    ],
  },
  {
    id: "border",
    title: "Timeline with Border",
    entries: [
      {
        id: "feature-released",
        time: "10 mins ago",
        title: "New Feature Released",
        description: "Launched the real-time chat feature across all user accounts.",
        author: "Natalie Brooks",
        marker: { kind: "icon-dashed", icon: "tabler:rocket" },
      },
      {
        id: "team-sync",
        time: "Today, 11:15 AM",
        title: "Team Sync-Up",
        description: "Reviewed sprint progress and discussed remaining tasks.",
        author: "Dora Duarte",
        marker: { kind: "icon-dashed", icon: "tabler:calendar-event" },
      },
      {
        id: "ui-design-review",
        time: "Yesterday, 2:40 PM",
        title: "UI Design Review",
        description: "Refined component spacing and color scheme for better accessibility.",
        author: "Lina Duarte",
        marker: { kind: "icon-dashed", icon: "tabler:palette" },
      },
      {
        id: "db-optimization",
        time: "Tuesday, 3:30 PM",
        title: "Database Optimization",
        description: "Refactored queries to reduce API response times by 35%.",
        author: "Heitor Neri",
        marker: { kind: "icon-dashed", icon: "tabler:database" },
      },
      {
        id: "compliance",
        time: "Last Thursday, 5:00 PM",
        title: "Compliance Check Passed",
        description: "Successfully passed GDPR compliance audit with zero violations.",
        author: "Clara Neri",
        marker: { kind: "icon-dashed", icon: "tabler:lock" },
      },
    ],
  },
  {
    id: "users",
    title: "Timeline with Users",
    entries: [
      {
        id: "dashboard-revamp",
        title: "Dashboard Revamp Completed",
        description: "The new layout and theme for the analytics dashboard have been deployed.",
        author: "Dora Moura",
        marker: { kind: "avatar", name: "Dora Moura" },
      },
      {
        id: "onboarding-guide",
        title: "Onboarding Guide Published",
        description: "Uploaded the latest documentation to help new users get started quickly.",
        author: "Eva Neri",
        marker: { kind: "avatar", name: "Eva Neri" },
      },
      {
        id: "performance",
        title: "Performance Improvements",
        description: "Reduced page load time by optimizing image assets and scripts.",
        author: "Davi Leal",
        marker: { kind: "avatar", name: "Davi Leal" },
      },
      {
        id: "security-patch",
        title: "Security Patch Released",
        description: "Patched a vulnerability related to token expiration in the API.",
        author: "Greta Duarte",
        marker: { kind: "avatar", name: "Greta Duarte" },
      },
      {
        id: "client-training",
        title: "Client Training Session",
        description: "Hosted a live training session with 30+ clients on the new reporting tools.",
        author: "Pia Alves",
        marker: { kind: "avatar", name: "Pia Alves" },
      },
    ],
  },
];
