/** Conteúdo das páginas de erro do Spark (error-400 … error-maintenance). */

export type ErrorActionTone = "primary" | "secondary" | "info";

export type ErrorAction = {
  label: string;
  tone: ErrorActionTone;
  /** `solid` = preenchido; `outline` = só borda. */
  appearance: "solid" | "outline";
  /** Âncora (`#slug`); sem `href` o botão é um `<button>`. */
  href?: string;
  /** Volta ao histórico do navegador. */
  goBack?: boolean;
};

export type ErrorPageDefinition = {
  code: string;
  title: string;
  /** Linhas do parágrafo (quebra de linha entre elas). */
  message: string[];
  actions: ErrorAction[];
  /** Espaçamento interno do bloco central (utilitários Tailwind). */
  bodyPadding: string;
  /** Margem acima dos botões. */
  actionsMargin: string;
};

const DASHBOARD_HREF = "#index";

export const ERROR_PAGES: Record<string, ErrorPageDefinition> = {
  "error-400": {
    code: "400",
    title: "Oops! Invalid Request",
    message: ["The request couldn’t be processed. Please check the URL or try again."],
    actions: [
      { label: "Go Back", tone: "secondary", appearance: "outline", goBack: true },
      { label: "Back to Dashboard", tone: "primary", appearance: "solid", href: DASHBOARD_HREF },
    ],
    bodyPadding: "p-3",
    actionsMargin: "mt-7.5",
  },
  "error-401": {
    code: "401",
    title: "Access Restricted",
    message: ["You are not authorized to access this page."],
    actions: [{ label: "Return Home", tone: "primary", appearance: "solid", href: DASHBOARD_HREF }],
    bodyPadding: "p-3",
    actionsMargin: "mt-10",
  },
  "error-403": {
    code: "403",
    title: "Permission Required",
    message: [
      "You don’t have the required permissions to view this page.",
      "Please contact your administrator or try a different account.",
    ],
    actions: [
      { label: "Go to Dashboard", tone: "primary", appearance: "solid", href: DASHBOARD_HREF },
      { label: "Back", tone: "secondary", appearance: "outline", goBack: true },
    ],
    bodyPadding: "p-9",
    actionsMargin: "mt-9",
  },
  "error-404": {
    code: "404",
    title: "Nothing Here",
    message: ["We couldn’t find the page you were looking for. It might have been moved or deleted."],
    actions: [
      { label: "Back to Home", tone: "primary", appearance: "solid", href: DASHBOARD_HREF },
      { label: "Search", tone: "info", appearance: "outline" },
    ],
    bodyPadding: "p-6",
    actionsMargin: "mt-8",
  },
  "error-408": {
    code: "408",
    title: "Connection Timed Out",
    message: ["The request took too long to respond. Please check your connection and try again."],
    actions: [
      { label: "Try Again", tone: "primary", appearance: "solid" },
      { label: "Get Help", tone: "info", appearance: "outline" },
    ],
    bodyPadding: "p-9",
    actionsMargin: "mt-8",
  },
  "error-500": {
    code: "500",
    title: "Server Error",
    message: ["We ran into an issue while processing your request. Please try again in a moment."],
    actions: [
      { label: "Try Again", tone: "primary", appearance: "solid" },
      { label: "Get Support", tone: "info", appearance: "outline" },
    ],
    bodyPadding: "p-9",
    actionsMargin: "mt-8",
  },
};

export const MAINTENANCE_PAGE = {
  title: "Site Under Maintenance",
  message: ["We’re currently performing scheduled maintenance.", "Please check back soon."],
  actions: [
    { label: "Call Support", tone: "primary", appearance: "solid" },
    { label: "Send Email", tone: "info", appearance: "solid" },
  ] satisfies ErrorAction[],
} as const;
