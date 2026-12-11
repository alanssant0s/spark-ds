import { DS_BRANDS } from "@ds";
import { ROUTES } from "@/routes/registry";

/** Seção da página que a navegação rola até (id do elemento). */
export type LandingSectionId = "features" | "brands" | "screens" | "components" | "faq";

export const NAV_LINKS: { id: LandingSectionId; label: string }[] = [
  { id: "features", label: "Features" },
  { id: "brands", label: "Brands" },
  { id: "screens", label: "Screens" },
  { id: "components", label: "Components" },
  { id: "faq", label: "FAQ" },
];

/** Slug do app de demonstração aberto pelos botões "Live demo". */
export const DEMO_SLUG = "index";

/** Números exibidos na faixa de estatísticas, calculados a partir do próprio projeto. */
const componentModules = import.meta.glob("../../../../src/components/*/index.ts");

export const LANDING_STATS: { value: string; label: string }[] = [
  { value: `${Object.keys(ROUTES).length}+`, label: "Ready-made screens" },
  { value: `${Object.keys(componentModules).length}+`, label: "React components" },
  { value: `${DS_BRANDS.length}`, label: "Switchable brands" },
  { value: "3", label: "Light, dark & semi-dark" },
];

export type TechItem = { icon: string; label: string };

export const TECH_STACK: TechItem[] = [
  { icon: "tabler:brand-react", label: "React 19" },
  { icon: "tabler:brand-typescript", label: "TypeScript" },
  { icon: "tabler:brand-tailwind", label: "Tailwind CSS v4" },
  { icon: "tabler:brand-vite", label: "Vite" },
  { icon: "tabler:chart-dots", label: "Charts & maps" },
  { icon: "tabler:accessible", label: "Accessible" },
];

export type Feature = { icon: string; title: string; description: string };

export const FEATURES: Feature[] = [
  {
    icon: "tabler:palette",
    title: "Multi-brand by design",
    description:
      "Every color, radius, shadow and font is a semantic ds-* token. Swap the brand with one attribute and the whole UI follows.",
  },
  {
    icon: "tabler:moon-stars",
    title: "Light, dark & semi-dark",
    description:
      "Three appearance modes with a dark or light sidebar, plus accent colors. Logos and charts adapt to the surface they sit on.",
  },
  {
    icon: "tabler:components",
    title: "Component library",
    description:
      "Buttons, tables, modals, date pickers, drawers, toasts and more — typed, composable and styled only through tokens.",
  },
  {
    icon: "tabler:layout-dashboard",
    title: "Complete admin apps",
    description:
      "CRM, HRM, ecommerce, finance, projects, chat, email and calendar — real screens with data, not empty mockups.",
  },
  {
    icon: "tabler:chart-bar",
    title: "Charts, tables & forms",
    description:
      "Dozens of chart types, data tables with sorting and pagination, wizards, validation and file uploads out of the box.",
  },
  {
    icon: "tabler:devices",
    title: "Responsive layouts",
    description:
      "Vertical, horizontal, boxed, compact and off-canvas shells with sidebar and topbar color variations.",
  },
  {
    icon: "tabler:brand-typescript",
    title: "Strict TypeScript",
    description:
      "Fully typed props and tokens, functional components and no magic numbers. Autocomplete everywhere.",
  },
  {
    icon: "tabler:bolt",
    title: "Fast to adopt",
    description:
      "Plain React and Tailwind v4 — no runtime CSS-in-JS. Drop it into Vite, Next.js or any React host.",
  },
];

export type ScreenShot = {
  id: string;
  label: string;
  /** Slug da rota aberta pelo botão "Open this screen". */
  slug: string;
  image: string;
  title: string;
  description: string;
};

export const SCREENSHOTS: ScreenShot[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    slug: "index",
    image: "/images/landing/dashboard.jpg",
    title: "Ecommerce dashboard",
    description: "KPIs, revenue charts and order tables that read well at a glance.",
  },
  {
    id: "analytics",
    label: "Analytics",
    slug: "dashboard-analytics",
    image: "/images/landing/analytics.jpg",
    title: "Analytics dashboard",
    description: "Traffic, engagement and conversion widgets built from the same chart kit.",
  },
  {
    id: "crm",
    label: "CRM pipeline",
    slug: "apps-crm-pipeline",
    image: "/images/landing/crm-pipeline.jpg",
    title: "CRM pipeline",
    description: "Deal boards with drag-friendly columns, owners and value summaries.",
  },
  {
    id: "chat",
    label: "Chat",
    slug: "apps-chat",
    image: "/images/landing/chat.jpg",
    title: "Team chat",
    description: "Conversation list, threads, attachments and presence states.",
  },
  {
    id: "email",
    label: "Email",
    slug: "apps-email-inbox",
    image: "/images/landing/email.jpg",
    title: "Email inbox",
    description: "Folders, labels and a dense message list with attachments and starred states.",
  },
  {
    id: "kanban",
    label: "Kanban",
    slug: "apps-projects-kanban",
    image: "/images/landing/kanban.jpg",
    title: "Projects kanban",
    description: "Task boards for sprints and delivery, ready for real workflows.",
  },
];

/** Hero: presença do RH, para a capa não repetir o dashboard de loja. */
export const HERO_IMAGE = "/images/landing/attendance.jpg";

/** Mesma tela (calendário) nos dois modos, usada na comparação claro/escuro. */
export const LIGHT_PREVIEW_IMAGE = "/images/landing/calendar.jpg";
export const DARK_PREVIEW_IMAGE = "/images/landing/calendar-dark.jpg";

export type FaqEntry = { id: string; question: string; answer: string };

export const FAQ: FaqEntry[] = [
  {
    id: "stack",
    question: "What is Spark DS built with?",
    answer:
      "React 19, TypeScript and Tailwind CSS v4. Components are plain functional components styled through semantic design tokens, so there is no runtime CSS-in-JS.",
  },
  {
    id: "brands",
    question: "How does brand switching work?",
    answer:
      "Each brand is a block of CSS variables scoped to a data-ds-brand attribute. Set it on the document — or on any wrapper element — and every component restyles itself, including fonts, radii and shadows.",
  },
  {
    id: "dark",
    question: "Does it support dark mode?",
    answer:
      "Yes. Set data-ds-theme to light, dark or semi-dark. Semi-dark keeps the content light while the navigation chrome turns dark.",
  },
  {
    id: "frameworks",
    question: "Can I use it outside Vite?",
    answer:
      "Spark DS ships as TypeScript source with React and Tailwind v4 as peer dependencies, so it works in Vite, Next.js and other React hosts that process Tailwind.",
  },
  {
    id: "customize",
    question: "How do I customize colors and typography?",
    answer:
      "Override the ds-* tokens in your own stylesheet or add a new brand block. Components never hard-code hex values, pixels or fonts, so one token change propagates everywhere.",
  },
];

/** Famílias de fonte das marcas, carregadas só na landing para o seletor ao vivo. */
export const BRAND_FONT_FAMILIES: string[] = [
  "Plus+Jakarta+Sans:wght@400;600;700",
  "Source+Sans+3:wght@400;600;700",
  "Archivo:wght@400;600;700",
  "Lato:wght@400;700",
  "DM+Sans:wght@400;600;700",
  "Space+Grotesk:wght@500;700",
  "Inter:wght@400;600;700;900",
  "Sora:wght@400;600;700",
  "IBM+Plex+Sans:wght@400;600;700",
  "Outfit:wght@400;600;700",
];
