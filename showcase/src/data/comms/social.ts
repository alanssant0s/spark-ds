import type { AvatarTone } from "./people";

export type SocialNavItem = {
  id: string;
  label: string;
  icon: string;
  /** Contagem exibida como selo à direita. */
  count?: number;
  countTone?: AvatarTone;
};

export const SOCIAL_PROFILE = { name: "Miguel Alves", role: "Content Creator", countryIso: "us", countryName: "US" } as const;

export const SOCIAL_NAV: SocialNavItem[] = [
  { id: "feed", label: "News Feed", icon: "tabler:smart-home" },
  { id: "messages", label: "Messages", icon: "tabler:message-circle", count: 5, countTone: "danger" },
  { id: "friends", label: "Friends", icon: "tabler:users" },
  { id: "notifications", label: "Notifications", icon: "tabler:bell", count: 12, countTone: "warning" },
  { id: "groups", label: "Groups", icon: "tabler:category" },
  { id: "pages", label: "Pages", icon: "tabler:book" },
  { id: "events", label: "Events", icon: "tabler:calendar-event" },
  { id: "settings", label: "Settings", icon: "tabler:settings" },
];

export const SOCIAL_CATEGORIES: string[] = ["Technology", "Travel", "Lifestyle", "Photography"];

export const SOCIAL_PROFILE_MENU: string[] = ["View Profile", "Send message", "Copy Profile Link"];
export const SOCIAL_PROFILE_MENU_DANGER: string[] = ["Block user", "Report user"];

export const SOCIAL_POST_MENU: string[] = ["Edit post", "Delete post", "Share", "Pin to top", "Report post"];

export type SocialComment = {
  id: string;
  author: string;
  postedAgo: string;
  text: string;
  replies?: SocialComment[];
};

type PostBase = { id: string; author: string; postedAgo: string };

export type SocialPost =
  | (PostBase & { kind: "media"; text: string; media: AvatarTone[] })
  | (PostBase & { kind: "quote"; quote: string; likes: number; comments: SocialComment[] })
  | (PostBase & { kind: "video"; text: string; videos: AvatarTone[] })
  | (PostBase & { kind: "poll"; title: string; text: string; options: string[] })
  | (PostBase & {
      kind: "event";
      title: string;
      boldTitle: string;
      text: string;
      details: Array<{ label: string; value: string }>;
    })
  | (PostBase & { kind: "text"; text: string });

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: "p1",
    kind: "media",
    author: "Miguel Alves",
    postedAgo: "about 2 minutes ago",
    text: "Story based around the idea of time lapse, animation to post soon!",
    media: ["warning", "info", "success"],
  },
  {
    id: "p2",
    kind: "quote",
    author: "Lina Alves",
    postedAgo: "about 30 minutes ago",
    quote: "Just finished a weekend project! Built a small weather app using React and OpenWeather API. Feeling excited to share the results with everyone soon. \u{1F680}",
    likes: 45,
    comments: [
      {
        id: "c1",
        author: "Lia Pacheco",
        postedAgo: "10 minutes ago",
        text: "That sounds awesome! Can't wait to see how you designed the UI.",
        replies: [{ id: "c1a", author: "Vitor Alves", postedAgo: "5 minutes ago", text: "I recently built something similar with Vue. Let's collaborate sometime!" }],
      },
    ],
  },
  {
    id: "p3",
    kind: "video",
    author: "Zeca Leal",
    postedAgo: "2 hours ago",
    text: "Sharing a couple of timelapses from my recent Iceland trip. Let me know which one you like most!",
    videos: ["primary", "secondary"],
  },
  {
    id: "p4",
    kind: "poll",
    author: "Ivo Farias",
    postedAgo: "Posted 1 hour ago",
    title: "\u{1F525} Quick Poll: What\u2019s your go-to front-end framework in 2025?",
    text: "We\u2019re gathering developer preferences for our next project. Cast your vote below! \u{1F4BB}",
    options: ["React (Meta)", "Vue.js (Evan You)", "Angular (Google)", "Svelte (Emerging Favorite)"],
  },
  {
    id: "p5",
    kind: "event",
    author: "Zeca Leal",
    postedAgo: "Posted 2 hours ago",
    title: "\u{1F4E2} You're Invited: ",
    boldTitle: "Dev Meetup 2025 \u2013 Build with AI",
    text: "Join developers and tech enthusiasts for an inspiring evening of AI-driven development talks, live demos, and networking opportunities.",
    details: [
      { label: "Date:", value: "Friday, 25th July 2025" },
      { label: "Time:", value: "6:00 PM IST" },
      { label: "Location:", value: "Online (Zoom \u2013 link to be shared)" },
    ],
  },
];

export const SOCIAL_ACHIEVEMENT = {
  title: "Congratulations, Anika! \u{1F389}",
  message: "You\u2019ve hit 1,000 followers ! Your content is making waves in the community!",
  stats: [
    { label: "Posts", value: "135" },
    { label: "Likes", value: "8,400" },
    { label: "Subscribers", value: "1,000" },
  ],
};

export type ActivityItem = { id: string; user: string; action: string; ago: string; kind: "follow" | "thumb" };

export const SOCIAL_MENTIONS = { title: "Mentions", subtitle: "3 stories mention you" };

export const SOCIAL_ACTIVITY: ActivityItem[] = [
  { id: "a1", user: "jenny.w", action: "started following you", ago: "2m ago", kind: "follow" },
  { id: "a2", user: "daniel92", action: "commented on your post", ago: "3m ago", kind: "thumb" },
  { id: "a3", user: "amelie.design", action: "liked your story", ago: "4m ago", kind: "thumb" },
  { id: "a4", user: "johnny_dev", action: "started following you", ago: "6m ago", kind: "follow" },
  { id: "a5", user: "art.gal", action: "liked your post", ago: "8m ago", kind: "thumb" },
];

export const SOCIAL_TRENDING: Array<{ id: string; topic: string; headline: string; tone: AvatarTone }> = [
  { id: "t1", topic: "Golden Globes:", headline: "The 27 Best moments from the Golden Globe Awards", tone: "warning" },
  { id: "t2", topic: "World Cricket:", headline: "India has won ICC T20 World Cup Yesterday", tone: "success" },
  { id: "t3", topic: "Antarctica:", headline: "Melting of Totten Glacier could cause high risk to areas near by sea", tone: "info" },
  { id: "t4", topic: "Global Tournament:", headline: "America has won Football match Yesterday", tone: "danger" },
];

export type SocialRequest = {
  id: string;
  /** Pessoa (avatar com iniciais) ou ícone (`icon`). */
  person?: string;
  icon?: { name: string; tone: AvatarTone };
  title: string;
  text: string;
  badge: { tone: AvatarTone; label: string };
  ago: string;
  action: string;
};

export const SOCIAL_REQUESTS: SocialRequest[] = [
  { id: "r1", person: "Enzo Moura", title: "Enzo Moura", text: "requested to collaborate on your design project.", badge: { tone: "primary", label: "New" }, ago: "2 minutes ago", action: "Accept" },
  { id: "r2", icon: { name: "tabler:bulb", tone: "info" }, title: "New Feature:", text: "Suggestion for dark mode support.", badge: { tone: "warning", label: "Pending" }, ago: "10 minutes ago", action: "Review" },
  { id: "r3", person: "Enzo Moura", title: "Client Feedback:", text: "Rui Farias left a review on your dashboard.", badge: { tone: "secondary", label: "Feedback" }, ago: "30 minutes ago", action: "Respond" },
  { id: "r4", icon: { name: "tabler:bug", tone: "primary" }, title: "Bug Report:", text: "Login form issue on Safari mobile.", badge: { tone: "danger", label: "Urgent" }, ago: "1 hour ago", action: "View" },
];
