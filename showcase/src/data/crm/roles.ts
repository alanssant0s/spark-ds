import type { IsoDate, PhotoKey } from "./types";

export type UserStatus = "Active" | "Inactive" | "Suspended";

export type RoleCard = {
  id: string;
  name: string;
  description: string;
  /** Nome Iconify (`tabler:*`). */
  icon: string;
  responsibilities: string[];
  totalUsers: number;
  /** Fotos exibidas na pilha de avatares. */
  members: PhotoKey[];
  updated: string;
};

/** Linha da tabela de usuários em `apps-users-roles`. */
export type RoleUser = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  name: string;
  email: string;
  role: string;
  updatedDate: IsoDate;
  /** Hora local no formato "9:45 AM". */
  updatedTime: string;
  status: UserStatus;
};

/** Linha da tabela de usuários em `apps-users-role-details`. */
export type RoleDetailUser = {
  id: string;
  /** Foto do tema exibida no avatar. */
  photo: PhotoKey;
  name: string;
  email: string;
  joinedDate: IsoDate;
  joinedTime: string;
  status: UserStatus;
};

export const USER_STATUSES: readonly UserStatus[] = ["Active", "Inactive", "Suspended"];
export const ROLE_NAMES: readonly string[] = ["Project Manager", "Developer", "Support Lead", "Security Officer"];

export const ROLE_CARDS: RoleCard[] = [
  { id: "security-officer", name: "Security Officer", description: "Handles platform safety and protocol reviews.", icon: "tabler:shield-lock", responsibilities: ["Daily Risk Assessment", "Manage Security Logs", "input Access Rights", "Emergency Protocols"], totalUsers: 4, members: ["user-7", "user-8", "user-9", "user-10"], updated: "1 hour ago" },
  { id: "project-manager", name: "Project Manager", description: "Coordinates planning and team delivery timelines.", icon: "tabler:briefcase", responsibilities: ["Timeline Tracking", "Task Assignments", "Budget input", "Stakeholder Reporting"], totalUsers: 5, members: ["user-2", "user-5", "user-6", "user-1", "user-8"], updated: "2 hours ago" },
  { id: "developer", name: "Developer", description: "Builds and maintains the platform core features.", icon: "tabler:code", responsibilities: ["Codebase Maintenance", "API Integration", "Unit Testing", "Feature Deployment"], totalUsers: 6, members: ["user-3", "user-4", "user-9", "user-10"], updated: "3 hours ago" },
  { id: "support-lead", name: "Support Lead", description: "Oversees customer support and service quality.", icon: "tabler:headset", responsibilities: ["Respond to Tickets", "Live Chat Supervision", "FAQ Updates", "Support Metrics Review"], totalUsers: 3, members: ["user-1", "user-5", "user-7"], updated: "30 min ago" },
];

/** Cartão exibido em `apps-users-role-details` (mesmo papel do primeiro cartão, com 17 usuários). */
export const ROLE_DETAIL_CARD: RoleCard = {
  ...ROLE_CARDS[0],
  responsibilities: ["Daily Risk Assessment", "Manage Security Logs", "Control Access Rights", "Emergency Protocols"],
  totalUsers: 17,
};

export const ROLE_USERS: RoleUser[] = [
  { id: "#USR00123", photo: "user-5", name: "Paulo Duarte", email: "nathan@companymail.com", role: "Project Manager", updatedDate: "2025-04-18", updatedTime: "9:45 AM", status: "Inactive" },
  { id: "#USR00145", photo: "user-3", name: "Enzo Farias", email: "leah@wavehub.io", role: "Developer", updatedDate: "2025-04-21", updatedTime: "3:15 PM", status: "Active" },
  { id: "#USR00162", photo: "user-1", name: "Rita Leal", email: "sophie@infrakit.io", role: "Support Lead", updatedDate: "2025-04-19", updatedTime: "10:00 AM", status: "Suspended" },
  { id: "#USR00178", photo: "user-2", name: "Wanda Moura", email: "david@devsync.com", role: "Developer", updatedDate: "2025-04-22", updatedTime: "8:15 AM", status: "Active" },
  { id: "#USR00189", photo: "user-4", name: "Elisa Alves", email: "isabella@tracklog.com", role: "Security Officer", updatedDate: "2025-04-20", updatedTime: "2:45 PM", status: "Active" },
  { id: "#USR00203", photo: "user-6", name: "Elisa Neri", email: "daniel@cloudops.dev", role: "Support Lead", updatedDate: "2025-04-15", updatedTime: "11:20 AM", status: "Inactive" },
  { id: "#USR00215", photo: "user-8", name: "Ursula Neri", email: "ava@digitalsphere.io", role: "Developer", updatedDate: "2025-04-23", updatedTime: "4:25 PM", status: "Active" },
  { id: "#USR00228", photo: "user-9", name: "Denis Neri", email: "mason@buildzone.io", role: "Security Officer", updatedDate: "2025-04-17", updatedTime: "6:10 PM", status: "Suspended" },
  { id: "#USR00239", photo: "user-9", name: "Kael Moura", email: "chloe@infraops.io", role: "Project Manager", updatedDate: "2025-04-11", updatedTime: "1:30 PM", status: "Inactive" },
];

export const ROLE_DETAIL_USERS: RoleDetailUser[] = [
  { id: "#USR76129", photo: "user-1", name: "Yasmin Neri", email: "elena@webcore.dev", joinedDate: "2025-07-19", joinedTime: "11:00 AM", status: "Active" },
  { id: "#USR58647", photo: "user-2", name: "Eli Pacheco", email: "jordan@mediaflow.com", joinedDate: "2025-07-21", joinedTime: "9:15 AM", status: "Inactive" },
  { id: "#USR94715", photo: "user-3", name: "Theo Moura", email: "lucas@intechlabs.com", joinedDate: "2025-07-20", joinedTime: "3:00 PM", status: "Suspended" },
  { id: "#USR40289", photo: "user-4", name: "Ivo Duarte", email: "sophia@skygrid.org", joinedDate: "2025-07-18", joinedTime: "10:30 AM", status: "Active" },
  { id: "#USR23981", photo: "user-5", name: "Enzo Leal", email: "ethan@logico.io", joinedDate: "2025-07-17", joinedTime: "5:55 PM", status: "Inactive" },
  { id: "#USR83742", photo: "user-6", name: "Yara Neri", email: "zara@fusionui.com", joinedDate: "2025-07-22", joinedTime: "9:10 AM", status: "Active" },
  { id: "#USR51268", photo: "user-7", name: "Wanda Alves", email: "benjamin@stackpulse.dev", joinedDate: "2025-07-20", joinedTime: "6:25 PM", status: "Inactive" },
  { id: "#USR17456", photo: "user-8", name: "Rosa Leal", email: "ava@cleardash.io", joinedDate: "2025-07-23", joinedTime: "8:45 AM", status: "Active" },
  { id: "#USR96421", photo: "user-9", name: "Otto Duarte", email: "mason@softmeta.app", joinedDate: "2025-07-21", joinedTime: "2:10 PM", status: "Suspended" },
  { id: "#USR71539", photo: "user-10", name: "Levi Pacheco", email: "chloe@flowbase.org", joinedDate: "2025-07-19", joinedTime: "12:35 PM", status: "Active" },
];
