export type SettingsFieldKind = "text" | "email" | "tel" | "number" | "url" | "file" | "color" | "textarea" | "select" | "multiselect" | "switch" | "action";

export type SettingsField = {
  id: string;
  kind: SettingsFieldKind;
  label: string;
  placeholder?: string;
  /** Valor inicial (cores, interruptores ligados). */
  defaultValue?: string;
  defaultChecked?: boolean;
  options?: readonly string[];
  rows?: number;
  /** Ocupa as duas colunas da grade. */
  wide?: boolean;
};

export type SettingsSection = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  fields: SettingsField[];
};

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: "general",
    title: "General Info",
    subtitle: "Shop basics",
    icon: "tabler:building-store",
    fields: [
      { id: "shop-name", kind: "text", label: "Shop Name", placeholder: "e.g., Vona Store" },
      { id: "support-email", kind: "email", label: "Support Email", placeholder: "support@vona.com" },
      { id: "phone", kind: "tel", label: "Phone", placeholder: "+1 234 567 8901" },
      { id: "business-hours", kind: "text", label: "Business Hours", placeholder: "Mon-Fri, 9 AM - 6 PM" },
    ],
  },
  {
    id: "store",
    title: "Store Details",
    subtitle: "Business info",
    icon: "tabler:building",
    fields: [
      { id: "business-name", kind: "text", label: "Business Name", placeholder: "e.g., Acme Retail LLC" },
      { id: "registration", kind: "text", label: "Registration Number", placeholder: "e.g., 123456789" },
      { id: "business-address", kind: "textarea", label: "Business Address", placeholder: "123 Main Street, City, Country", rows: 2, wide: true },
    ],
  },
  {
    id: "branding",
    title: "Branding",
    subtitle: "Logo & colors",
    icon: "tabler:palette",
    fields: [
      { id: "logo", kind: "file", label: "Logo Upload" },
      { id: "favicon", kind: "file", label: "Favicon" },
      { id: "primary-color", kind: "color", label: "Primary Color", defaultValue: "#4f46e5" },
      { id: "accent-color", kind: "color", label: "Accent Color", defaultValue: "#22c55e" },
    ],
  },
  {
    id: "currency",
    title: "Currency & Tax",
    subtitle: "Regional setup",
    icon: "tabler:pig-money",
    fields: [
      { id: "currency", kind: "select", label: "Default Currency", options: ["USD", "EUR", "GBP", "INR"] },
      { id: "tax-rate", kind: "number", label: "Tax Rate (%)", placeholder: "e.g., 7.5" },
      { id: "auto-tax", kind: "switch", label: "Enable Auto Tax Calculation", defaultChecked: true, wide: true },
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    subtitle: "Delivery setup",
    icon: "tabler:truck",
    fields: [
      { id: "origin", kind: "text", label: "Default Origin", placeholder: "California, USA" },
      { id: "free-threshold", kind: "number", label: "Free Shipping Threshold", placeholder: "e.g., 100" },
      { id: "methods", kind: "multiselect", label: "Available Methods", options: ["Standard Delivery", "Express", "Pickup"], wide: true },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    subtitle: "Gateways & modes",
    icon: "tabler:credit-card",
    fields: [
      { id: "stripe", kind: "switch", label: "Enable Stripe", defaultChecked: true },
      { id: "paypal", kind: "switch", label: "Enable PayPal" },
      { id: "stripe-key", kind: "text", label: "Stripe Key", placeholder: "pk_live_..." },
      { id: "paypal-id", kind: "text", label: "PayPal Client ID", placeholder: "e.g., Abcd1234" },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    subtitle: "Emails & alerts",
    icon: "tabler:bell",
    fields: [
      { id: "order-emails", kind: "switch", label: "Enable Order Emails", defaultChecked: true },
      { id: "low-stock", kind: "switch", label: "Enable Low Stock Alerts" },
      { id: "sms", kind: "switch", label: "Enable SMS Notifications" },
    ],
  },
  {
    id: "invoices",
    title: "Invoices & Receipts",
    subtitle: "Billing templates",
    icon: "tabler:file-text",
    fields: [
      { id: "invoice-prefix", kind: "text", label: "Invoice Prefix", placeholder: "INV-" },
      { id: "tax-breakdown", kind: "switch", label: "Include Tax Breakdown", defaultChecked: true },
      { id: "pdf", kind: "switch", label: "Enable PDF Download" },
    ],
  },
  {
    id: "seo",
    title: "SEO & Legal",
    subtitle: "Policies & SEO",
    icon: "tabler:world",
    fields: [
      { id: "meta-title", kind: "text", label: "Meta Title", placeholder: "Your Shop Title" },
      { id: "meta-description", kind: "textarea", label: "Meta Description", placeholder: "Brief description for SEO", rows: 2 },
      { id: "privacy", kind: "url", label: "Privacy Policy URL", placeholder: "https://example.com/privacy" },
      { id: "terms", kind: "url", label: "Terms & Conditions URL", placeholder: "https://example.com/terms" },
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    subtitle: "3rd-party apps",
    icon: "tabler:plug",
    fields: [
      { id: "analytics", kind: "text", label: "Google Analytics ID", placeholder: "UA-XXXXX-Y" },
      { id: "pixel", kind: "text", label: "Facebook Pixel ID", placeholder: "1234567890" },
      { id: "mailchimp", kind: "text", label: "Mailchimp API Key", placeholder: "key-xxxxx" },
    ],
  },
  {
    id: "backup",
    title: "Backup & Restore",
    subtitle: "Data recovery",
    icon: "tabler:database",
    fields: [
      { id: "manual-backup", kind: "action", label: "Create Manual Backup" },
      { id: "restore", kind: "file", label: "Restore from File" },
      { id: "auto-backup", kind: "switch", label: "Enable Auto Backups (Weekly)", wide: true },
    ],
  },
  {
    id: "advanced",
    title: "Advanced",
    subtitle: "System controls",
    icon: "tabler:settings",
    fields: [
      { id: "maintenance", kind: "switch", label: "Enable Maintenance Mode" },
      { id: "debug", kind: "switch", label: "Debug Mode" },
      { id: "footer-script", kind: "textarea", label: "Custom Script (Footer)", placeholder: "Paste custom JavaScript here", rows: 3, wide: true },
    ],
  },
];
