import type { AvatarSpec, CountryCode, Tone } from "./types";

/** Cartão de pessoa da página `apps-users-contacts`. */
export type TeamMember = {
  id: string;
  name: string;
  avatar: AvatarSpec;
  country: CountryCode;
  role: string;
  badge: { label: string; tone: Tone };
  handle: string;
  website: string;
  posts: string;
  followers: string;
  followings: string;
  /** Texto relativo, ex.: "1 hour ago". */
  updated: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  { id: "member-01", name: "Breno Alves", avatar: { photo: "user-1" }, country: "GB", role: "Lead UI/UX Designer", badge: { label: "Admin", tone: "secondary" }, handle: "@Founder", website: "sophiacarter.com", posts: "134", followers: "29.8k", followings: "1125", updated: "1 hour ago" },
  { id: "member-02", name: "Cora Leal", avatar: { photo: "user-2" }, country: "US", role: "Product Manager", badge: { label: "Verified", tone: "success" }, handle: "@danielpm", website: "daniellee.com", posts: "98", followers: "12.5k", followings: "860", updated: "2 hours ago" },
  { id: "member-03", name: "Levi Alves", avatar: { photo: "user-3" }, country: "ES", role: "Marketing Head", badge: { label: "Team Lead", tone: "info" }, handle: "@maria", website: "mariaworks.es", posts: "205", followers: "18.4k", followings: "1432", updated: "3 hours ago" },
  { id: "member-04", name: "Theo Leal", avatar: { photo: "user-4" }, country: "CN", role: "Frontend Developer", badge: { label: "Contributor", tone: "warning" }, handle: "@liamdev", website: "liamzhang.cn", posts: "67", followers: "9.3k", followings: "540", updated: "10 mins ago" },
  { id: "member-05", name: "Rui Pacheco", avatar: { photo: "user-7" }, country: "CA", role: "Senior Backend Engineer", badge: { label: "Moderator", tone: "primary" }, handle: "@DevOps", website: "ethanwright.dev", posts: "89", followers: "16.4k", followings: "734", updated: "45 mins ago" },
  { id: "member-06", name: "Caio Alves", avatar: { photo: "user-8" }, country: "IT", role: "Content Strategist", badge: { label: "Top Creator", tone: "danger" }, handle: "@isamoretti", website: "moretti.io", posts: "162", followers: "24.7k", followings: "921", updated: "2 hours ago" },
  { id: "member-07", name: "Luiz Duarte", avatar: { photo: "user-9" }, country: "JP", role: "Full Stack Developer", badge: { label: "Contributor", tone: "info" }, handle: "@kenjicode", website: "kenjitanaka.dev", posts: "113", followers: "13.9k", followings: "678", updated: "30 mins ago" },
  { id: "member-08", name: "Tais Alves", avatar: { photo: "user-10" }, country: "EG", role: "Data Scientist", badge: { label: "Analyst", tone: "warning" }, handle: "@amira.codes", website: "amira-ai.tech", posts: "176", followers: "21.1k", followings: "998", updated: "20 mins ago" },
];

export const TEAM_DESIGNATIONS: readonly string[] = ["Backend Engineer", "Content Strategist", "Full Stack Developer", "Data Scientist"];
export const TEAM_LOCATIONS: readonly string[] = ["Canada", "Italy", "Japan", "Egypt"];
export const TEAM_DEPARTMENTS: readonly string[] = ["Engineering", "Marketing", "Development", "Data"];
