import type { FinanceTone } from "./tone";

export type AuthorizedApp = {
  id: string;
  name: string;
  description: string;
  /** Nome Iconify do logotipo. */
  icon: string;
  iconTone: FinanceTone;
  plan: string;
  syncLabel: string;
  account: string;
  lastSync: string;
  /** Uso da cota (0-100). */
  usagePercent: number;
};

export type IntegrationTier = "Free" | "Premium";

export type Integration = {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconTone: FinanceTone;
  tier: IntegrationTier;
  website: string;
};

export const FREE_INTEGRATION_LIMIT = 3;

export const AUTHORIZED_APPS: AuthorizedApp[] = [
  {
    id: "google-analytics",
    name: "Google Analytics",
    description: "Google Analytics is a free web analytics service offered by Google that tracks and reports website traffic.",
    icon: "tabler:brand-google",
    iconTone: "danger",
    plan: "Free Plan",
    syncLabel: "Sync: Every 15 mins",
    account: "analytics@domain.com",
    lastSync: "12:56 pm, 12 May",
    usagePercent: 80,
  },
  {
    id: "asana",
    name: "Asana",
    description: "Asana is a work management platform that helps teams organize, track, and manage their work more effectively.",
    icon: "tabler:brand-asana",
    iconTone: "danger",
    plan: "Premium Plan",
    syncLabel: "Sync: Every 10 mins",
    account: "project@asana.com",
    lastSync: "09:30 am, 18 May",
    usagePercent: 65,
  },
  {
    id: "dropbox",
    name: "Dropbox",
    description: "Dropbox is a cloud storage platform for securely storing, sharing, and accessing files from anywhere.",
    icon: "tabler:brand-dropbox",
    iconTone: "primary",
    plan: "Business Plan",
    syncLabel: "Sync: Every 30 mins",
    account: "files@dropbox.com",
    lastSync: "03:45 pm, 19 May",
    usagePercent: 92,
  },
];

export const INTEGRATIONS: Integration[] = [
  { id: "amazon", name: "Amazon", description: "Amazon Web Services offers scalable cloud computing and hosting solutions for businesses of all sizes...", icon: "tabler:brand-amazon", iconTone: "warning", tier: "Free", website: "www.amazon.com" },
  { id: "figma", name: "Figma", description: "Figma is a collaborative interface design tool that helps teams design and prototype together in real time...", icon: "tabler:brand-figma", iconTone: "secondary", tier: "Premium", website: "www.figma.com" },
  { id: "microsoft", name: "Microsoft", description: "Microsoft provides productivity software and cloud services including Office 365, Azure, and more...", icon: "tabler:brand-windows", iconTone: "info", tier: "Premium", website: "www.microsoft.com" },
  { id: "openai", name: "OpenAI", description: "OpenAI provides cutting-edge artificial intelligence APIs and tools to integrate AI into your apps...", icon: "tabler:brand-openai", iconTone: "neutral", tier: "Free", website: "www.openai.com" },
  { id: "slack", name: "Slack", description: "Slack is a messaging app for teams that connects people, information, and tools together in one place...", icon: "tabler:brand-slack", iconTone: "secondary", tier: "Premium", website: "www.slack.com" },
  { id: "spotify", name: "Spotify", description: "Spotify is a digital music service that gives you access to millions of songs and podcasts...", icon: "tabler:brand-spotify", iconTone: "success", tier: "Free", website: "www.spotify.com" },
  { id: "meta", name: "Meta", description: "Meta connects billions of people through its apps and services including Facebook, Instagram, and WhatsApp...", icon: "tabler:brand-meta", iconTone: "primary", tier: "Premium", website: "www.meta.com" },
  { id: "apple", name: "Apple", description: "Apple designs and develops consumer electronics, software, and online services including iPhone...", icon: "tabler:brand-apple", iconTone: "neutral", tier: "Free", website: "www.apple.com" },
  { id: "airbnb", name: "Airbnb", description: "Airbnb is an online marketplace for lodging, primarily homestays for vacation rentals, and tourism activities...", icon: "tabler:brand-airbnb", iconTone: "danger", tier: "Premium", website: "www.airbnb.com" },
];

export const INTEGRATION_PAGE_COUNT = 5;
export const INTEGRATION_INITIAL_PAGE = 2;
