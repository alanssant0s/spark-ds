/** Dados da página `pages-about-us` (texto do Spark). */

export type AboutService = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
};

export type OfficeLocation = {
  id: string;
  country: string;
  /** Código do conjunto `flag` (bandeira 4x3 circular via `circle-flags`). */
  flagCode: string;
  addressLines: string[];
};

export const HERO_TRUSTED_LABEL = "Trusted by 1M+ AI innovators worldwide";

export const HERO_AVATAR_NAMES: readonly string[] = ["Davi Farias", "Sergio Moura", "Bruno Pacheco", "Anita Moura", "Lia Farias"];

export const ABOUT_SERVICES: readonly AboutService[] = [
  {
    id: "consulting",
    icon: "tabler:device-desktop",
    title: "Strategic Consulting",
    description:
      "We help businesses define clear digital goals and create custom strategies that align with long-term success. From planning to execution.",
  },
  {
    id: "seo",
    icon: "tabler:layout",
    title: "SEO & Traffic Growth",
    description:
      "Boost your search visibility and drive organic traffic with our comprehensive SEO services — including keyword strategy, technical audits, etc.",
  },
  {
    id: "social",
    icon: "tabler:brush",
    title: "Social Media Management",
    description:
      "Elevate your brand's presence with targeted content, community engagement, and performance analytics across platforms like Instagram, Facebook, etc.",
  },
  {
    id: "web",
    icon: "tabler:code",
    title: "Custom Web Development",
    description:
      "We build modern, scalable websites and applications tailored to your business needs — optimized for speed, mobile responsiveness.",
  },
  {
    id: "brand",
    icon: "tabler:rocket",
    title: "Brand Identity & Design",
    description:
      "From logos to full brand systems, we create memorable visual identities that express your values and connect with your target audience.",
  },
  {
    id: "analytics",
    icon: "tabler:palette",
    title: "Analytics & Insights",
    description:
      "Turn data into decisions with real-time dashboards, performance reports, and analytics solutions that help you measure success.",
  },
];

export const TEAM_MEMBERS: readonly TeamMember[] = [
  { id: "david-dev", name: "Miguel Alves", role: "Chief Executive Officer" },
  { id: "michael-lee", name: "Rui Moura", role: "Head of Development" },
  { id: "sophia-gomez", name: "Maya Pacheco", role: "Marketing Director" },
  { id: "daniel-kim", name: "Hugo Leal", role: "UI/UX Lead" },
  { id: "hannah-white", name: "Nicolas Duarte", role: "Product Manager" },
  { id: "liam-smith", name: "Diego Leal", role: "Frontend Developer" },
  { id: "chloe-brown", name: "Elisa Moura", role: "Data Analyst" },
  { id: "ethan-ross", name: "Enzo Leal", role: "QA Specialist" },
  { id: "lena-marshall", name: "Luiz Neri", role: "UI/UX Designer" },
];

export const OFFICES: readonly OfficeLocation[] = [
  {
    id: "us",
    country: "United States",
    flagCode: "us",
    addressLines: ["501 Elm Street, Suite 500", "New York, NY 10001", "USA"],
  },
  {
    id: "gb",
    country: "United Kingdom",
    flagCode: "gb",
    addressLines: ["221B Baker Street", "London, NW1 6XE", "United Kingdom"],
  },
  {
    id: "in",
    country: "India",
    flagCode: "in",
    addressLines: ["15 MG Road, 2nd Floor", "Bengaluru, Karnataka 560001", "India"],
  },
];
