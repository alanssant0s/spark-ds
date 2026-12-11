export type MasonryPost =
  | {
      kind: "article";
      id: string;
      title: string;
      excerpt: string;
      tags: string[];
      author: string;
    }
  | {
      kind: "quote";
      id: string;
      quote: string;
      source: string;
      sourceTitle: string;
      author: string;
    };

const article = (id: string, title: string, excerpt: string, tags: string[], author: string): MasonryPost => ({
  kind: "article",
  id,
  title,
  excerpt,
  tags,
  author,
});

export const MASONRY_POSTS: MasonryPost[] = [
  article(
    "figma",
    "Mastering Figma: 7 Pro Tips for Better UI Design",
    "Unlock advanced techniques in Figma that can speed up your workflow and help you create pixel-perfect designs every time.",
    ["Figma", "UX", "Tips"],
    "Nara Leal",
  ),
  {
    kind: "quote",
    id: "quote",
    quote: "A well-known quote, contained in a blockquote element.",
    source: "Someone famous in",
    sourceTitle: "Source Title",
    author: "Miguel Moura",
  },
  article(
    "css-grid",
    "Understanding CSS Grid: A Complete Beginner’s Guide",
    "Explore the fundamentals of CSS Grid layout and learn how to create modern.",
    ["CSS", "Frontend", "Web Design"],
    "Enzo Neri",
  ),
  article(
    "ai",
    "The Future of AI in Everyday Apps",
    "Artificial Intelligence is reshaping how we interact with software. From smart assistants to predictive analytics, here’s what’s coming next.",
    ["AI", "Technology", "Innovation"],
    "Levi Leal",
  ),
  article(
    "javascript",
    "Top 10 JavaScript Tricks You Didn’t Know",
    "JavaScript has plenty of hidden gems. This list goes beyond the basics, giving you shortcuts and lesser-known features to write cleaner code.",
    ["JavaScript", "Tips", "Coding"],
    "Cora Duarte",
  ),
  article(
    "minimalism",
    "Why Minimalism Works in Web Design",
    "Sometimes, less is more. Discover how minimalistic design choices improve usability, reduce clutter, and create stronger focus for users across digital experiences.",
    ["Design", "Minimalism", "Trends"],
    "Iara Pacheco",
  ),
  article(
    "tailwind",
    "Getting Started with Tailwind CSS in 2025",
    "Tailwind continues to dominate utility-first styling. Learn how to set up your environment and build your first responsive components quickly.",
    ["Tailwind", "Frontend", "Guide"],
    "Raul Pacheco",
  ),
  article(
    "dark-mode",
    "Dark Mode: Design Principles You Should Know",
    "With dark mode becoming a standard feature, it’s important to understand contrast, accessibility, and design adjustments for user comfort.",
    ["Dark Mode", "UI", "Accessibility"],
    "Vera Leal",
  ),
  article(
    "ux-writing",
    "Why Storytelling Matters in UX Writing",
    "Words shape user experiences. Good UX writing blends clarity with storytelling, ensuring users not only understand but enjoy every step.",
    ["UX Writing", "Content", "Design"],
    "Elisa Alves",
  ),
  article(
    "nextjs",
    "Building Scalable Apps with Next.js",
    "Next.js has quickly become the go-to framework for modern apps. Here’s how you can take advantage of its server-side rendering and API routes to build scalable projects.",
    ["Next.js", "Performance", "Development"],
    "Dora Neri",
  ),
];
