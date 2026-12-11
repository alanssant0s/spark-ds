import type { AvatarTone } from "./people";

export type ForumThread = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  postedAgo: string;
  answers: number;
  endsIn: string;
  votes: number;
  /** Selo à direita do card (contagem de novas respostas ou "New"). */
  badge: { tone: AvatarTone; label: string };
};

export const FORUM_THREADS: ForumThread[] = [
  { id: "thread-1", category: "Development Talk", title: "What's the best JavaScript framework in 2025?", excerpt: "With so many frameworks available, developers often debate which one offers the best balance of performance, scalability, and ease of use. Share your thoughts!", author: "Anita Duarte", postedAgo: "1 hour ago", answers: 45, endsIn: "3 days", votes: 732, badge: { tone: "success", label: "New" } },
  { id: "thread-2", category: "AI & Ethics", title: "Should AI tools be regulated by governments?", excerpt: "As AI becomes more powerful, discussions around ethics and control are growing. What’s your take on government involvement?", author: "Luiz Leal", postedAgo: "2 hours ago", answers: 62, endsIn: "4 days", votes: 894, badge: { tone: "warning", label: "23" } },
  { id: "thread-3", category: "Product Design", title: "Is minimalism still relevant in modern UI design?", excerpt: "Clean interfaces have been a trend for years, but some argue they now lack innovation. What’s your opinion?", author: "Miguel Moura", postedAgo: "3 hours ago", answers: 31, endsIn: "2 days", votes: 410, badge: { tone: "primary", label: "8" } },
  { id: "thread-4", category: "Career Growth", title: "What’s better for growth: startups or large companies?", excerpt: "Both have pros and cons—startups offer agility, while big companies provide stability. Which helped your career most?", author: "Clara Duarte", postedAgo: "5 hours ago", answers: 50, endsIn: "1 day", votes: 612, badge: { tone: "primary", label: "12" } },
  { id: "thread-5", category: "DevOps", title: "CI/CD or traditional release cycles: what works better?", excerpt: "Continuous deployment speeds up delivery, but some teams prefer slower, stable releases. What’s your team's approach?", author: "Ursula Leal", postedAgo: "8 hours ago", answers: 76, endsIn: "6 days", votes: 1005, badge: { tone: "secondary", label: "18" } },
  { id: "thread-6", category: "Open Source", title: "What’s the best way to start contributing to open source?", excerpt: "Many developers want to join the open-source movement but don’t know where to begin. What advice would you give?", author: "Marina Moura", postedAgo: "12 minutes ago", answers: 39, endsIn: "7 days", votes: 558, badge: { tone: "dark", label: "7" } },
];

export const FORUM_CATEGORIES: string[] = ["Development Talk", "AI & Ethics", "Product Design", "Career Growth", "Open Source"];

export const FORUM_POPULAR_QUESTIONS: string[] = [
  "Unlocking the Secrets of Modern UI Design",
  "How to Build a Portfolio with Tailwind CSS",
  "Boost Productivity with These Web Dev Tools",
  "The Future of Frontend: Trends to Watch in 2025",
  "Essential Tips for Clean and Maintainable Code",
];

export const FORUM_POPULAR_TAGS: string[] = [
  "Web Design",
  "Frontend",
  "Tailwind CSS",
  "JavaScript",
  "React",
  "Startup",
  "DevTools",
  "Open Source",
  "Performance",
  "UX/UI",
  "SEO",
];

/** Ano de referência do título do post (o tema usa `new Date().getFullYear()`). */
export const FORUM_REFERENCE_YEAR = 2026;

export type ForumReply = {
  id: string;
  author: string;
  postedAt: string;
  /** Texto simples; `link` opcional é inserido entre `before` e `after`. */
  body: string;
  link?: { label: string; before: string; after: string };
  replies?: ForumReply[];
};

export const FORUM_POST_PARAGRAPHS: string[] = [
  "With the ever-evolving front-end landscape, JavaScript frameworks are at the heart of most web development stacks. In 2025, options like React, Vue 3, Angular, Svelte, SolidJS, and even newer players continue to battle for dominance in terms of performance, developer experience, ecosystem, and community support.",
  "React remains a popular choice due to its strong community, wide adoption, and extensive tooling, while Vue 3 continues to grow thanks to its approachable syntax and composition API. On the other hand, Svelte and SolidJS are gaining attention for their compile-time optimization and ultra-fast runtime performance.",
  "We'd love to hear your experience: Which framework do you use and why? Are you prioritizing performance, learning curve, community support, or integration capabilities? Share your insights, real-world comparisons, and predictions for the future!",
];

export const FORUM_REPLIES: ForumReply[] = [
  {
    id: "r1",
    author: "Miguel Moura",
    postedAt: "15 Apr 2025 \u00b7 09:20AM",
    body: "Customers are reporting that the checkout page freezes after submitting their payment information.",
    replies: [
      { id: "r1a", author: "Anita Pacheco", postedAt: "15 Apr 2025 \u00b7 11:47AM", body: "That might be caused by the third-party payment gateway. I recommend testing in incognito mode and checking for any JS errors in the console." },
      { id: "r1b", author: "Miguel Pacheco", postedAt: "16 Apr 2025 \u00b7 10:15AM", body: "We\u2019ve noticed this issue before when the CDN cache hasn't been cleared properly. Try purging the cache and reloading the page." },
    ],
  },
  {
    id: "r2",
    author: "Pia Moura",
    postedAt: "14 Apr 2025 \u00b7 04:15PM",
    body: "You can also clear the browser cache or try a different browser. We had a similar issue with Chrome extensions interfering before.",
  },
  {
    id: "r3",
    author: "Anita Pacheco",
    postedAt: "16 Apr 2025 \u00b7 08:04AM",
    body: "",
    link: { before: "The ", label: "System Status Page", after: " has been updated. We're actively monitoring and will release a patch within 24 hours." },
    replies: [
      { id: "r3a", author: "Pia Moura", postedAt: "16 Apr 2025 \u00b7 08:30AM", body: "Thanks for the update! We'll notify the customers and let them know the issue is being resolved." },
    ],
  },
];

/** Total exibido em "Replies(15)" (o tema mostra o total do tópico, não só as respostas de exemplo). */
export const FORUM_REPLY_TOTAL = 15;
