import type { AvatarTone } from "./people";

export type BlogPost = {
  id: string;
  category: string;
  /** Cor do selo de categoria (o tema alterna entre dark/primary/success...). */
  categoryTone: AvatarTone;
  title: string;
  excerpt: string;
  tags: string[];
  /** Data já formatada como no tema. */
  date: string;
  comments: number;
  views: number;
  author: string;
  /** Tom do placeholder de capa; `null` = card sem imagem. */
  cover: AvatarTone | null;
  /** Card em destaque (fundo em gradiente, só no grid). */
  highlighted?: boolean;
};

export const BLOG_LIST_POSTS: BlogPost[] = [
  { id: "list-1", category: "Development", categoryTone: "dark", title: "Building REST APIs with Node.js", excerpt: "Learn how to design and build scalable REST APIs with Node.js and Express in this step-by-step tutorial.", tags: ["Node.js", "API", "Tutorial"], date: "Feb 2, 2025", comments: 16, views: 8974, author: "Rui Farias", cover: "warning" },
  { id: "list-2", category: "Design", categoryTone: "primary", title: "10 Essential UI Design Tips for Better User Experience", excerpt: "Discover key principles and practical tips to enhance usability, accessibility, and aesthetics in your web design.", tags: ["Design", "UI/UX", "Tips"], date: "Mar 10, 2025", comments: 24, views: 12346, author: "Caio Farias", cover: "dark" },
  { id: "list-3", category: "Technology", categoryTone: "success", title: "How AI is Transforming Modern Web Development", excerpt: "Explore how artificial intelligence is revolutionizing the way developers build, test, and deploy web applications.", tags: ["AI", "Web", "Technology"], date: "Apr 5, 2025", comments: 32, views: 15478, author: "Ivo Neri", cover: "success" },
  { id: "list-4", category: "Marketing", categoryTone: "warning", title: "Top 5 Content Marketing Strategies That Work in 2025", excerpt: "Learn how to build a strong content plan, leverage social media trends, and boost engagement.", tags: ["Marketing", "SEO", "Strategy"], date: "May 18, 2025", comments: 19, views: 9812, author: "Eva Pacheco", cover: "dark" },
  { id: "list-5", category: "Startup", categoryTone: "info", title: "Scaling Your Startup: Lessons from Successful Founders", excerpt: "Explore actionable insights from entrepreneurs on managing growth, funding rounds, and building strong company culture.", tags: ["Startup", "Growth", "Business"], date: "Jun 9, 2025", comments: 27, views: 14532, author: "Breno Neri", cover: "info" },
];

/**
 * Posts do grid. O tema usa masonry; com CSS `columns` a ordem abaixo reproduz a
 * distribuição do original em 4 colunas (Figma+dados, IA+negócios, REST+design, SEO+destaque). O masonry do tema varia entre cargas conforme as imagens chegam.
 */
export const BLOG_GRID_POSTS: BlogPost[] = [
  { id: "grid-1", category: "Design", categoryTone: "dark", title: "Mastering Figma: 7 Pro Tips for Better UI Design", excerpt: "Unlock advanced techniques in Figma that can speed up your workflow and help you create pixel-perfect designs every time.", tags: ["Figma", "UX", "Tips"], date: "Jan 20, 2025", comments: 23, views: 3842, author: "Nara Leal", cover: null },
  { id: "grid-5", category: "Data Science", categoryTone: "dark", title: "Top Data Science Trends in 2025", excerpt: "Get ahead in the data science field with the latest trends, technologies, and tools that are reshaping the industry.", tags: ["Data Science", "Trends", "2025"], date: "Aug 17, 2025", comments: 20, views: 6870, author: "Dora Pacheco", cover: "danger" },
  { id: "grid-2", category: "Technology", categoryTone: "dark", title: "The Future of Artificial Intelligence", excerpt: "Discover how AI is transforming industries and what the future holds for this cutting-edge technology.", tags: ["AI", "Technology", "Innovation"], date: "May 28, 2025", comments: 89, views: 8654, author: "Rosa Alves", cover: "dark" },
  { id: "grid-8", category: "Business", categoryTone: "dark", title: "5 Key Tips for New Entrepreneurs", excerpt: "Start your entrepreneurial journey with these 5 essential tips that will guide you through the first year of business.", tags: ["Business", "Entrepreneur", "Startup"], date: "May 10, 2025", comments: 88, views: 15842, author: "Noa Moura", cover: "success" },
  { id: "grid-3", category: "Development", categoryTone: "dark", title: "Building REST APIs with Node.js", excerpt: "Learn how to design and build scalable REST APIs with Node.js and Express in this step-by-step tutorial.", tags: ["Node.js", "API", "Tutorial"], date: "Feb 2, 2025", comments: 16, views: 8974, author: "Rui Farias", cover: "warning" },
  { id: "grid-7", category: "Design", categoryTone: "dark", title: "Web Design Trends to Watch in 2025", excerpt: "Explore the top web design trends that will shape the user experience in 2025.", tags: ["Web Design", "UX/UI", "Trends"], date: "Apr 16, 2025", comments: 36, views: 1102, author: "Anna White", cover: null },
  { id: "grid-4", category: "Marketing", categoryTone: "dark", title: "SEO Strategies for 2025: How to Rank Higher", excerpt: "Boost your website's search engine ranking with these proven SEO techniques for 2025.", tags: ["SEO", "Marketing", "Growth"], date: "Feb 14, 2025", comments: 22, views: 3090, author: "Pia Duarte", cover: "dark" },
  { id: "grid-6", category: "Data Science", categoryTone: "dark", title: "Top Data Science Trends in 2025", excerpt: "Get ahead in the data science field with the latest trends, technologies, and tools that are reshaping the industry.", tags: ["Data Science", "Trends", "2025"], date: "Jun 05, 2025", comments: 55, views: 9875, author: "Dora Pacheco", cover: null, highlighted: true },
];

export type BlogCategory = { name: string; count: number };

export const BLOG_CATEGORIES: BlogCategory[] = [
  { name: "Development", count: 12 },
  { name: "Design", count: 8 },
  { name: "Marketing", count: 5 },
  { name: "Technology", count: 9 },
  { name: "Startup", count: 6 },
];

export const BLOG_POPULAR_POSTS: string[] = [
  "Unlocking the Secrets of Modern UI Design",
  "How to Build a Portfolio with Tailwind CSS",
  "Boost Productivity with These Web Dev Tools",
  "The Future of Frontend: Trends to Watch in 2025",
  "Essential Tips for Clean and Maintainable Code",
];

export const BLOG_POPULAR_TAGS: string[] = [
  "Web Designn",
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

export type BlogArticle = {
  title: string;
  category: string;
  date: string;
  comments: number;
  views: number;
  paragraphs: string[];
  /** Trecho destacado dentro do último parágrafo: [antes, destaque, depois]. */
  highlightedParagraph: [string, string, string];
  helpful: { yes: number; total: number };
  author: { name: string; role: string; bio: string };
};

export const BLOG_ARTICLE: BlogArticle = {
  title: "Mastering the Art of Focus: Tools & Strategies for Deep Work",
  category: "Productivity",
  date: "Mar 18, 2025",
  comments: 42,
  views: 982,
  paragraphs: [
    "In a world full of constant notifications and distractions, developing the ability to focus has become a superpower. This article dives into proven methods for cultivating deep work and staying productive in a digital age.",
    "Eliminating distractions and building a workflow that encourages uninterrupted focus can drastically improve your efficiency. Whether you're coding, writing, or designing \u2014 deep work leads to higher quality output and greater satisfaction.",
    "Some effective strategies include time-blocking your calendar, using tools like Pomodoro timers, and creating a distraction-free workspace. Even just 90 minutes of intentional, focused work per day can compound into massive progress over time.",
  ],
  highlightedParagraph: [
    "By embracing stillness and training your attention, ",
    "you\u2019ll uncover a new level of clarity and creativity",
    " that transforms how you work and what you\u2019re capable of achieving.",
  ],
  helpful: { yes: 41, total: 72 },
  author: {
    name: "Lina Neri",
    role: "Productivity Coach",
    bio: "Nathan is passionate about helping creators, developers, and entrepreneurs reclaim their time and do meaningful work. He writes regularly about mindful productivity and digital wellness.",
  },
};

export const BLOG_AUTHOR_CATEGORIES: string[] = ["Technology", "Design", "Development", "Business", "Lifestyle"];
