/** Dados da página `pages-search-results`. */

export type ToolType = "chatbot" | "analytics" | "image" | "voice" | "automation";
export type PricingTier = "free" | "pro" | "enterprise";

export type SearchResult = {
  id: string;
  title: string;
  url: string;
  /** Trechos do resumo; `highlight: true` vira negrito. */
  summary: { text: string; highlight?: boolean }[];
  author: string;
  published: string;
  users: string;
  feedback: number;
  rating: string;
  toolType: ToolType;
  pricing: PricingTier;
};

export const INITIAL_QUERY = "AI Content Tools";

/** Total exibido no cabeçalho enquanto todos os resultados da amostra estão visíveis. */
export const TOTAL_RESULTS = 72;

export const POPULAR_SEARCHES: readonly string[] = ["Text Generation", "Image AI", "Speech", "Coding"];

export const RELATED_SEARCHES: readonly string[] = [
  "AI SaaS Platforms",
  "AI Code Generators",
  "AI Productivity Tools",
  "AI for Marketing",
];

export const FEATURED_CREATORS: readonly string[] = [
  "Fabio Duarte",
  "Lara Pacheco",
  "Maya Pacheco",
  "Nicolas Duarte",
  "Luiz Neri",
];

export const TOOL_TYPE_OPTIONS = [
  { value: "", label: "Tool Type" },
  { value: "chatbot", label: "Chatbot" },
  { value: "analytics", label: "Analytics" },
  { value: "image", label: "Image Generator" },
  { value: "voice", label: "Voice AI" },
  { value: "automation", label: "Automation" },
] as const;

export const PRICING_OPTIONS = [
  { value: "", label: "Pricing" },
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise" },
] as const;

/** Páginas do rodapé; o último valor após a reticência é o fim da lista. */
export const PAGINATION_PAGES: readonly (number | "ellipsis")[] = [1, 2, 3, "ellipsis", 4, 5];

/** Posição (após quantos resultados) do bloco "Featured AI Creators". */
export const FEATURED_BLOCK_AFTER = 3;

export const SEARCH_RESULTS: readonly SearchResult[] = [
  {
    id: "neurovision",
    title: "NeuroVision AI – Smart Analytics Dashboard",
    url: "https://example.com/neurovision-ai",
    summary: [
      { text: "NeuroVision AI is a powerful analytics platform that uses " },
      { text: "machine learning", highlight: true },
      { text: " to transform raw data into actionable insights, perfect for startups and enterprises." },
    ],
    author: "Fabio Duarte",
    published: "Aug 10, 2025",
    users: "3,200+",
    feedback: 145,
    rating: "4.9",
    toolType: "analytics",
    pricing: "enterprise",
  },
  {
    id: "synthchat",
    title: "SynthChat – AI Conversational Assistant",
    url: "https://example.com/synthchat",
    summary: [
      {
        text: "SynthChat is an intelligent chatbot solution designed for customer support and team collaboration, offering natural language understanding and real-time integrations.",
      },
    ],
    author: "Lara Pacheco",
    published: "Jul 28, 2025",
    users: "2,450+",
    feedback: 89,
    rating: "4.7",
    toolType: "chatbot",
    pricing: "pro",
  },
  {
    id: "visionarygen",
    title: "VisionaryGen – AI Image Creator",
    url: "https://example.com/visionarygen",
    summary: [
      {
        text: "VisionaryGen is a creative AI platform that generates stunning images, graphics, and illustrations from text prompts, helping designers and marketers save time and boost creativity.",
      },
    ],
    author: "Nara Duarte",
    published: "Jun 15, 2025",
    users: "1,780+",
    feedback: 67,
    rating: "4.8",
    toolType: "image",
    pricing: "free",
  },
  {
    id: "echoai",
    title: "EchoAI – Voice & Speech Recognition",
    url: "https://example.com/echoai",
    summary: [
      {
        text: "EchoAI offers advanced speech recognition and voice synthesis, enabling businesses to build smart assistants, transcription tools, and voice-enabled applications.",
      },
    ],
    author: "Hugo Leal",
    published: "May 30, 2025",
    users: "1,120+",
    feedback: 54,
    rating: "4.6",
    toolType: "voice",
    pricing: "pro",
  },
];
