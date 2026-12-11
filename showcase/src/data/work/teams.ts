import type { WorkTone } from "./types";

export type TeamCard = {
  id: string;
  name: string;
  badge: string;
  badgeTone: WorkTone;
  totalMembers: number;
  /** Quantos avatares aparecem antes do contador "+N". */
  visibleMembers: number;
  rank: number;
  description: string;
  progressLabel: string;
  progress: number;
  updated: string;
};

export const TEAM_CARDS: readonly TeamCard[] = [
  { id: "team-1", name: "IT-01 - Design Team", badge: "New", badgeTone: "primary", totalMembers: 4, visibleMembers: 4, rank: 5, description: "The Design Team focuses on creating intuitive user experiences and visually appealing interfaces. We handle UI/UX design, prototyping, and brand consistency across all digital products.", progressLabel: "Status of current project", progress: 65, updated: "1 hour ago" },
  { id: "team-2", name: "IT-02 - Development Team", badge: "Active", badgeTone: "success", totalMembers: 6, visibleMembers: 5, rank: 2, description: "Responsible for application logic, backend development, API integration, and performance optimization across platforms.", progressLabel: "Current Sprint Progress", progress: 82, updated: "3 hour ago" },
  { id: "team-3", name: "IT-03 - QA Team", badge: "Ongoing", badgeTone: "warning", totalMembers: 5, visibleMembers: 5, rank: 3, description: "Ensures software stability, conducts manual & automated tests, maintains bug reports & release validation.", progressLabel: "Testing Cycle Progress", progress: 74, updated: "yesterday" },
  { id: "team-4", name: "MK-01 - Marketing Team", badge: "Active", badgeTone: "info", totalMembers: 8, visibleMembers: 5, rank: 4, description: "Handles brand messaging, campaigns, email automation, awareness growth & product launch communication.", progressLabel: "Campaign Performance", progress: 58, updated: "5 hours ago" },
  { id: "team-5", name: "FN-01 - Finance Team", badge: "Stable", badgeTone: "secondary", totalMembers: 3, visibleMembers: 3, rank: 1, description: "Maintains accounts, revenue reporting, budgeting, compliance tracking & payroll processing.", progressLabel: "Quarterly Closure Progress", progress: 91, updated: "2 days ago" },
  { id: "team-6", name: "CS-01 - Customer Success Team", badge: "Busy", badgeTone: "danger", totalMembers: 7, visibleMembers: 5, rank: 6, description: "Onboards new clients, resolves customer issues, monitors usage retention & improves satisfaction scores.", progressLabel: "SLA Response Performance", progress: 48, updated: "4 hours ago" },
];
