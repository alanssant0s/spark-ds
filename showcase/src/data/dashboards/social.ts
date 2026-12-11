import type { Tone } from "./types";

/** Quem publicou e há quanto tempo. */
export type PostAuthor = { name: string; postedAt: string };

export type PostComment = { id: string; author: string; postedAt: string; text: string; replies?: PostComment[] };

export type MediaTile = { id: string; icon: string; tone: Tone; aspect: "square" | "wide" | "video" };

export type PollOption = { id: string; label: string };

export type MetaLine = { label: string; value: string };

export type LikeState = { liked: boolean; likeLabel?: string };

export const POST_MENU = [
  { id: "edit", label: "Edit Post" },
  { id: "delete", label: "Delete Post" },
  { id: "share", label: "Share" },
  { id: "pin", label: "Pin to Top" },
  { id: "report", label: "Report Post" },
];

export const SHORT_POST_MENU = [
  { id: "share", label: "Share" },
  { id: "report", label: "Report" },
];

export const POLL_OPTIONS: PollOption[] = [
  { id: "react", label: "React (Meta)" },
  { id: "vue", label: "Vue.js (Evan You)" },
  { id: "angular", label: "Angular (Google)" },
  { id: "svelte", label: "Svelte (Emerging Favorite)" },
];

export const COMPOSER_ACTIONS = [
  { id: "tag", icon: "tabler:user", label: "Tag" },
  { id: "location", icon: "tabler:map-pin", label: "Location" },
  { id: "photo", icon: "tabler:camera", label: "Photo" },
  { id: "feeling", icon: "tabler:mood-smile", label: "Feeling" },
];

export const CONGRATS = {
  title: "Congratulations, Miguel Alves! 🎉",
  highlight: "5,000 subscribers",
  stats: [
    { id: "posts", label: "Posts", value: "250" },
    { id: "likes", label: "Likes", value: "15,200" },
    { id: "subscribers", label: "Subscribers", value: "5,000" },
  ],
};

export const ACHIEVEMENT = {
  title: "Achievement Unlocked",
  ribbon: "🏅 Level Up",
  heading: "Impressive Progress, Miguel Alves!",
  highlight: "Milestone Tier 3",
  stats: [
    { id: "achievements", label: "Achievements", value: "28" },
    { id: "followers", label: "Followers", value: "7,840" },
    { id: "score", label: "Score", value: "1,920" },
  ],
};

/** Comentários do post de trilhas (versão com resposta aninhada). */
export const TRAIL_COMMENTS: PostComment[] = [
  {
    id: "ethan",
    author: "Diego Alves",
    postedAt: "20 minutes ago",
    text: "Loved your recent project! Really curious to see how you implemented the animations.",
    replies: [
      {
        id: "mia",
        author: "Clara Neri",
        postedAt: "12 minutes ago",
        text: "I created something similar in Angular last month — would love to swap tips!",
      },
    ],
  },
];

export const TRAIL_COMMENTS_DETAILED: PostComment[] = [
  {
    id: "ethan",
    author: "Diego Alves",
    postedAt: "20 minutes ago",
    text: "This sounds amazing! Excited to see the photos — the last set you shared was incredible.",
    replies: [
      {
        id: "mia",
        author: "Clara Neri",
        postedAt: "12 minutes ago",
        text: "I hiked there last month! Those trails are perfect for photography — can't wait to see your shots!",
      },
    ],
  },
];

export const WORKSHOP_DETAILS: MetaLine[] = [
  { label: "Date", value: "Saturday, 14th September 2025" },
  { label: "Time", value: "10:00 AM – 4:00 PM" },
  { label: "Location", value: "Green Valley National Park (Meeting point to be shared)" },
];

export const WORKSHOP_TILES: MetaLine[] = [
  { label: "Date", value: "14 September 2025" },
  { label: "Time", value: "10:00 AM – 4:00 PM" },
  { label: "Location", value: "Green Valley National Park" },
];

export const JOB_DETAILS: MetaLine[] = [
  { label: "Role", value: "Front-End Developer" },
  { label: "Skills", value: "React, Vue, ESBuild, Tailwind" },
  { label: "Location", value: "Remote (Worldwide)" },
];

export const POSTS = {
  seasons: {
    author: { name: "Lina Alves", postedAt: "about 5 minutes ago" },
    text: "Story inspired by the beauty of changing seasons — a nature-themed animation coming soon!",
  },
  trails: {
    author: { name: "Yasmin Alves", postedAt: "30 minutes ago" },
    text: "Spent the weekend exploring the local trails! Captured some amazing nature shots and can’t wait to post them soon. 🌿📸",
    quote: "Discovering peaceful nature trails today — captured some beautiful shots I can't wait to share. 🌲✨",
  },
  workshop: {
    author: { name: "Zeca Leal", postedAt: "Posted 2 hours ago" },
    title: "🌿 Save the Date: Nature Photography Workshop 2025",
    text: "Join fellow creatives and outdoor enthusiasts for an inspiring weekend of nature photography tips, live field sessions, and community networking.",
  },
  timelapse: {
    author: { name: "Miguel Alves", postedAt: "Posted 2 hours ago" },
    text: "Sharing a couple of timelapses from my recent Iceland trip. Let me know which one you like most!",
  },
  poll: {
    author: { name: "Ivo Farias", postedAt: "Posted 10 hours ago" },
    title: "🔥 Quick Poll: What’s your go-to front-end framework in 2025?",
    text: "We’re gathering developer preferences for our next project. Cast your vote below! 💻",
  },
  job: {
    author: { name: "Sergio Alves", postedAt: "Posted 4 hours ago" },
    title: "🌟 Hiring: Front-End Developer",
    text: "Our team is growing! Looking for a talented developer experienced with modern JS frameworks.",
  },
  link: {
    author: { name: "Tomas Neri", postedAt: "6 hours ago" },
    text: "Found this helpful tool for UI designers — bookmarking it for future projects!",
    cardTitle: "UI Component Library Explorer",
    cardText: "Browse, compare and preview hundreds of UI components for modern frameworks.",
  },
  weather: {
    author: { name: "Miguel Neri", postedAt: "Just now" },
    temperature: "23°C",
    place: "Vancouver",
    text: "Perfect weather for a walk by the water today 🌊✨",
  },
  song: {
    author: { name: "Fran Moura", postedAt: "3 hours ago" },
    title: "🎧 Song of the Day",
    text: "Found this calming track for focus sessions — highly recommend giving it a listen.",
    track: "Dreamscape Horizon",
    artist: "By SynthWaves",
  },
  eventCover: {
    author: { name: "Zeca Leal", postedAt: "2 hours ago" },
    badge: "📸 Photography Event",
    title: "Nature Photography Workshop 2025",
    text: "A weekend event designed for photographers and outdoor lovers to learn, collaborate, and capture stunning nature moments together.",
  },
  communityPoll: {
    author: { name: "Ivo Farias", postedAt: "10 hours ago" },
    badge: "📊 Community Poll",
    title: "Choose your favorite front-end framework in 2025",
    text: "Your vote helps us decide what to adopt for our next UI toolkit update.",
  },
  sunset: {
    author: { name: "Ursula Neri", postedAt: "1 hour ago" },
    text: "Dropping my favorite shot from yesterday's sunset hike. 🌅 Nature always surprises me.",
  },
  inspiration: {
    author: { name: "Nina Pacheco", postedAt: "Shared an inspiration" },
    quote: "“Creativity is intelligence having fun.”",
    text: "A reminder to keep exploring, learning, and building.",
  },
} satisfies Record<string, { author: PostAuthor } & Record<string, unknown>>;
