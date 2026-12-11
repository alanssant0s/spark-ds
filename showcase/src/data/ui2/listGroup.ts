import type { Tone } from "@/screens/ui2/parts/tones";

export const BASIC_ITEMS: readonly string[] = [
  "Dropbox Cloud Storage",
  "Slack Team Collaboration",
  "Microsoft Windows OS",
  "Zendesk Customer Support",
  "Stripe Payment Integration",
];

export const ACTIVE_ITEMS: readonly string[] = [
  "GitHub Repository",
  "Figma Design Tool",
  "Notion Workspace",
  "Trello Task Manager",
  "DigitalOcean Cloud",
];

export const LINK_ITEMS: readonly { label: string; as: "a" | "button"; state?: "active" | "disabled" }[] = [
  { label: "Stripe Payment Integration", as: "a", state: "active" },
  { label: "Dropbox Cloud Service", as: "a" },
  { label: "Slack Communication", as: "button" },
  { label: "Notion Productivity App", as: "button" },
  { label: "Zendesk Support Tool", as: "a", state: "disabled" },
];

export const FLUSH_ITEMS: readonly string[] = [
  "Slack Collaboration Tool",
  "Dropbox Cloud Storage",
  "Notion Workspace Organizer",
  "Zendesk Customer Support",
  "Stripe Payment Processor",
];

export const HORIZONTAL_GROUPS: readonly (readonly string[])[] = [
  ["Slack", "Notion", "Dropbox"],
  ["Figma", "Stripe", "Zendesk"],
  ["Trello", "Asana", "ClickUp"],
];

export type ContextualItem = { label: string; tone?: Tone };

/** O 5º texto ("ite") é assim no original. */
export const CONTEXTUAL_ITEMS: readonly ContextualItem[] = [
  { label: "Dapibus ac facilisis in" },
  { label: "A simple primary list group item", tone: "primary" },
  { label: "A simple secondary list group item", tone: "secondary" },
  { label: "A simple success list group item", tone: "success" },
  { label: "A simple danger list group ite", tone: "danger" },
  { label: "A simple warning list group item", tone: "warning" },
  { label: "A simple info list group item", tone: "info" },
  { label: "A simple light list group item", tone: "light" },
  { label: "A simple dark list group item", tone: "dark" },
];

export type CustomContentItem = { id: string; heading: string; age: string; text: string; note: string };

export const CUSTOM_CONTENT_ITEMS: readonly CustomContentItem[] = ["a", "b", "c"].map((id) => ({
  id,
  heading: "List group item heading",
  age: "3 days ago",
  text: "Donec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.",
  note: "Donec id elit non mi porta.",
}));

export type BadgeItem = { label: string; count: string; tone: "primary" | "success" | "danger" | "warning" };

export const BADGE_ITEMS: readonly BadgeItem[] = [
  { label: "Gmail Notifications", count: "14", tone: "primary" },
  { label: "Unprocessed Orders", count: "2", tone: "success" },
  { label: "Urgent Tickets", count: "99+", tone: "danger" },
  { label: "Completed Transactions", count: "20+", tone: "success" },
  { label: "Invoices Awaiting Approval", count: "12", tone: "warning" },
];

export type NumberedItem = { title: string; description: string; count: string };

export const NUMBERED_ITEMS: readonly NumberedItem[] = [
  {
    title: "Admin Dashboard Pro",
    description: "A premium admin dashboard with modern UI components.",
    count: "865",
  },
  { title: "Vue Admin Lite", description: "Clean and minimal admin panel built with Vue.js.", count: "140" },
  {
    title: "Angular Admin Panel",
    description: "Lightweight and powerful Angular-based admin template. 85",
    count: "85",
  },
];
