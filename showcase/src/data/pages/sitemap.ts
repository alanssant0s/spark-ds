/** Dados da página `pages-sitemap`. */

export type SitemapTone = "default" | "primary" | "info" | "danger" | "dark";

export type SitemapNode = {
  label: string;
  /** Ícone Iconify; só os itens de topo dos cartões 2 e 3 têm. */
  icon?: string;
  tone?: SitemapTone;
  children?: readonly SitemapNode[];
};

export type SitemapGroup = {
  id: string;
  title: string;
  nodes: readonly SitemapNode[];
};

const leaves = (...labels: string[]): SitemapNode[] => labels.map((label) => ({ label }));

export const SITEMAP_GROUPS: readonly SitemapGroup[] = [
  {
    id: "dashboards",
    title: "AI Dashboards",
    nodes: [
      {
        label: "Analytics",
        children: leaves("Model Metrics", "User Insights", "Prediction Logs", "Real-Time Monitor", "Data Pipelines"),
      },
      { label: "Model Hub", children: leaves("Overview", "Upload Model", "Version Control") },
      { label: "AI Documentation" },
      { label: "Sign In" },
      { label: "Create Account" },
    ],
  },
  {
    id: "applications",
    title: "AI Applications",
    nodes: [
      { label: "Training Scheduler", icon: "tabler:calendar" },
      { label: "Notifications", icon: "tabler:mail", children: leaves("Inbox", "Alerts", "Send Message") },
      { label: "Teams", icon: "tabler:users", children: leaves("Members", "Invite", "Permissions") },
      { label: "AI Projects", icon: "tabler:briefcase", children: leaves("Overview", "New Project", "Tasks") },
    ],
  },
  {
    id: "reports",
    title: "AI Reports & Settings",
    nodes: [
      {
        label: "Reports",
        icon: "tabler:chart-bar",
        tone: "primary",
        children: leaves("Model Accuracy", "User Activity", "Performance Trends"),
      },
      {
        label: "Billing",
        icon: "tabler:wallet",
        tone: "info",
        children: leaves("Subscriptions", "Payments", "Credits"),
      },
      {
        label: "Settings",
        icon: "tabler:settings",
        tone: "danger",
        children: leaves("General", "Appearance", "Integrations", "Audit Logs"),
      },
      { label: "Logout", icon: "tabler:logout", tone: "dark" },
    ],
  },
];
