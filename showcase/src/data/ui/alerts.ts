import type { Tone } from "./tones";

export type AlertAppearance = "soft" | "solid";
export type AlertDismissStyle = "plain" | "round";

export type SimpleAlertSpec = {
  tone: Tone;
  appearance: AlertAppearance;
  text: string;
};

export const DEFAULT_ALERTS: readonly SimpleAlertSpec[] = [
  { tone: "primary", appearance: "soft", text: "This is a primary alert—something important you should know!" },
  { tone: "secondary", appearance: "soft", text: "This is a secondary alert—some additional context." },
  { tone: "success", appearance: "soft", text: "Success! Your operation was completed successfully." },
  { tone: "danger", appearance: "soft", text: "Error! Something went wrong—please try again." },
  { tone: "warning", appearance: "soft", text: "Warning! Please double-check your inputs." },
  { tone: "info", appearance: "soft", text: "Info: Here's something you might find useful." },
  { tone: "light", appearance: "soft", text: "Light alert—just a subtle notification." },
  { tone: "dark", appearance: "soft", text: "Dark alert—use for general-purpose messages." },
];

export const SOLID_ALERTS: readonly SimpleAlertSpec[] = [
  { tone: "primary", appearance: "solid", text: "Heads up! This is a primary alert with important information." },
  { tone: "secondary", appearance: "solid", text: "Notice: This is a secondary alert with supporting details." },
  { tone: "success", appearance: "solid", text: "Success! Your action was completed successfully." },
  { tone: "danger", appearance: "solid", text: "Error! Something went wrong—please try again later." },
  { tone: "warning", appearance: "solid", text: "Warning! Please review your input before proceeding." },
  { tone: "info", appearance: "solid", text: "Info: Here’s something you might find helpful." },
  { tone: "light", appearance: "solid", text: "Note: This is a light alert with a subtle message." },
  { tone: "dark", appearance: "solid", text: "Notice: This dark alert is great for general messages." },
];

export type LinkAlertSpec = {
  tone: Tone;
  appearance: AlertAppearance;
  before: string;
  link: string;
  after?: string;
};

export const LINK_ALERTS: readonly LinkAlertSpec[] = [
  { tone: "primary", appearance: "soft", before: "Need more info? Check out", link: "this primary link", after: "for important details." },
  { tone: "secondary", appearance: "soft", before: "Here's a secondary message with", link: "a helpful link", after: "for additional context." },
  { tone: "success", appearance: "soft", before: "Operation successful! View the results", link: "by clicking here." },
  { tone: "danger", appearance: "soft", before: "Something went wrong. Learn more", link: "through this alert link." },
  { tone: "info", appearance: "soft", before: "Here’s some information that may help—click", link: "this link", after: "to read more." },
  { tone: "light", appearance: "solid", before: "Just a light reminder with", link: "a gentle link", after: "to explore." },
  { tone: "dark", appearance: "soft", before: "This is a general dark alert. Find out more", link: "by clicking here." },
];

export type RichAlertSpec = {
  tone: Tone;
  /** Ícone à esquerda; o primeiro cartão do Spark não tem. */
  icon?: string;
  title: string;
  body: string;
  /** Rodapé: texto depois de um divisor ou botão de confirmação. */
  footer: { kind: "text"; text: string } | { kind: "button"; label: string };
};

const RICH_ALERT_BODY =
  "You’ve successfully read this important alert message. The text is intentionally a bit longer to demonstrate how spacing behaves in this kind of layout.";

export const RICH_ALERTS: readonly RichAlertSpec[] = [
  {
    tone: "success",
    title: "Great job!",
    body: RICH_ALERT_BODY,
    footer: { kind: "text", text: "Use margin utilities to keep your content clean and organized." },
  },
  {
    tone: "secondary",
    icon: "tabler:alarm-snooze",
    title: "Heads up!",
    body: "This alert message gives additional information with a longer message to show content spacing within an alert.",
    footer: { kind: "text", text: "Apply spacing classes wisely to maintain structure and clarity." },
  },
  {
    tone: "danger",
    icon: "tabler:phone-ringing",
    title: "Notice!",
    body: "You’ve just read through a primary alert message. The extra length helps show how well the layout handles content spacing.",
    footer: { kind: "button", label: "Got it" },
  },
];

export type CustomAlertSpec = {
  tone: Tone;
  text: string;
  /** Classes de borda (strings completas). */
  className?: string;
  /** Ícone antes do texto. */
  icon?: string;
  dismiss: AlertDismissStyle;
};

export const CUSTOM_ALERTS: readonly CustomAlertSpec[] = [
  { tone: "dark", text: "A dark alert with a bottom border!", className: "border-b-2 border-ds-ink", dismiss: "plain" },
  { tone: "success", text: "A success alert with a dashed border!", className: "border-2 border-dashed border-ds-success", dismiss: "plain" },
  { tone: "danger", text: "A danger alert with a thick border!", className: "border-2 border-ds-danger", dismiss: "plain" },
  { tone: "warning", text: "A warning alert with a custom close button!", dismiss: "round" },
  { tone: "info", text: "An info alert with a custom icon!", icon: "tabler:alert-octagon", dismiss: "plain" },
];

export const NOTICE_ALERT = {
  icon: "tabler:phone-ringing",
  title: "Notice!",
  body: "You’ve just read through a primary alert message. The extra length helps show how well the layout handles content spacing.",
} as const;

export const DISMISS_ALERT_TEXT = "A primary alert with a Dismiss Alerts!";
