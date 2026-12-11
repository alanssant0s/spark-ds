/** Escala de títulos de exibição (classes literais para o Tailwind encontrar). */
export const DISPLAY_SIZES: readonly { label: string; className: string }[] = [
  { label: "text-xs", className: "text-xs" },
  { label: "text-sm", className: "text-sm" },
  { label: "text-base", className: "text-base" },
  { label: "text-lg", className: "text-lg" },
  { label: "text-xl", className: "text-xl" },
  { label: "text-2xl", className: "text-2xl" },
  { label: "text-3xl", className: "text-3xl" },
  { label: "text-4xl", className: "text-4xl" },
  { label: "text-5xl", className: "text-5xl" },
  { label: "text-6xl", className: "text-6xl" },
  { label: "text-7xl", className: "text-7xl" },
  { label: "text-8xl", className: "text-8xl" },
  { label: "text-9xl", className: "text-9xl" },
];

export type ListEntry = { text: string; children?: readonly string[] };

export const UNORDERED_ITEMS: readonly ListEntry[] = [
  { text: "Fully responsive design" },
  { text: "Built with TailwindCSS 4 framework" },
  { text: "Clean and modern UI components" },
  { text: "Cross-browser compatibility" },
  {
    text: "Multiple form elements and validations",
    children: ["Rich input controls", "Step-based form wizards", "Real-time validation", "Customizable styles"],
  },
  { text: "Advanced chart and graph libraries" },
  { text: "Integrated data tables and sorting" },
  { text: "Developer-friendly code structure" },
];

export const ORDERED_ITEMS: readonly ListEntry[] = [
  { text: "Install all dependencies" },
  { text: "Configure project environment settings" },
  { text: "Set up folder structure and routing" },
  { text: "Integrate UI components and layout" },
  {
    text: "Implement core modules",
    children: [
      "Authentication & Authorization",
      "Dashboard widgets and metrics",
      "User profile management",
      "Notification & messaging systems",
    ],
  },
  { text: "Connect backend APIs and test data flow" },
  { text: "Optimize performance and responsive design" },
  { text: "Final testing and deployment" },
];

export const UNSTYLED_ITEMS: readonly ListEntry[] = [
  { text: "Install project dependencies" },
  { text: "Configure build settings", children: ["Update environment variables"] },
  { text: "Setup project structure and routes" },
  { text: "Launch local development server" },
];

export const INLINE_LIST_ITEMS: readonly string[] = ["HTML", "CSS", "JavaScript"];
export const INLINE_BULLET_ITEMS: readonly string[] = [
  "This is a list item.",
  "And another one.",
  "But they're displayed inline.",
];

export type QuoteAlign = "start" | "center" | "end";

export type QuoteData = {
  quote: string;
  author: string;
  /** Nome da obra (`<cite>`). */
  source: string;
  align?: QuoteAlign;
};

export const ALIGNMENT_QUOTES: readonly QuoteData[] = [
  {
    quote: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "-Steve Jobs in",
    source: "Steve Jobs Biography",
    align: "center",
  },
  {
    quote: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci in",
    source: "Design Philosophy",
    align: "end",
  },
];

export const NAMING_SOURCE_QUOTE: QuoteData = {
  quote: "Design is not just what it looks like and feels like. Design is how it works.",
  author: "-Steve Jobs in",
  source: "Design Philosophy",
};

export const BLOCKQUOTES: readonly QuoteData[] = [
  { quote: "Good design is obvious. Great design is transparent.", author: "— Joe Sparano in", source: "Design Principles" },
  {
    quote: "First, solve the problem. Then, write the code.",
    author: "— John Johnson in",
    source: "Developer Wisdom",
    align: "center",
  },
  {
    quote: "Simplicity is the soul of efficiency.",
    author: "— Austin Freeman in",
    source: "Efficiency in Design",
    align: "end",
  },
];
