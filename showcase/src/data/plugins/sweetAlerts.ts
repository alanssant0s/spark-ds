import type { ButtonTone } from "@/screens/plugins/parts/ToneButton";

export type SweetAlertIcon = "info" | "warning" | "error" | "success" | "question";

export type SweetAlertId =
  | "basic"
  | "title"
  | "html"
  | "info"
  | "warning"
  | "error"
  | "success"
  | "question"
  | "long-content"
  | "confirm-button"
  | "with-cancel"
  | "image"
  | "auto-close"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end"
  | "custom-padding"
  | "ajax";

export type SweetAlertTrigger = { alertId: SweetAlertId; label: string; tone: ButtonTone };

export type SweetAlertRow = {
  id: string;
  title: string;
  description: string;
  triggers: SweetAlertTrigger[];
};

/** Alerta simples: ícone opcional, texto e botão de confirmação. */
export type MessageSpec = {
  title: string;
  text: string;
  icon?: SweetAlertIcon;
  confirmLabel: string;
  confirmTone: ButtonTone;
};

export const MESSAGE_ALERTS: Partial<Record<SweetAlertId, MessageSpec>> = {
  basic: { title: "Simple Alert", text: "This is a basic SweetAlert dialog.", confirmLabel: "OK", confirmTone: "primary" },
  title: {
    title: "Notice",
    text: "This is a titled alert with additional details.",
    icon: "question",
    confirmLabel: "OK",
    confirmTone: "primary",
  },
  info: {
    title: "Info",
    text: "This is an informational message to keep you updated.",
    icon: "info",
    confirmLabel: "Understood",
    confirmTone: "info",
  },
  warning: {
    title: "Warning",
    text: "Heads up! Something might require your attention.",
    icon: "warning",
    confirmLabel: "Got it",
    confirmTone: "warning",
  },
  error: {
    title: "Error",
    text: "An unexpected error occurred. Please try again.",
    icon: "error",
    confirmLabel: "Dismiss",
    confirmTone: "danger",
  },
  success: {
    title: "Success",
    text: "Action completed successfully!",
    icon: "success",
    confirmLabel: "Great!",
    confirmTone: "success",
  },
  question: {
    title: "Question",
    text: "Do you need more information about this feature?",
    icon: "question",
    confirmLabel: "Yes, please",
    confirmTone: "primary",
  },
};

export const DELETED_ITEM_RESULT: MessageSpec = {
  title: "Deleted!",
  text: "Your item has been successfully removed.",
  icon: "success",
  confirmLabel: "OK",
  confirmTone: "primary",
};

export const DELETED_FILE_RESULT: MessageSpec = {
  title: "Deleted!",
  text: "The file has been deleted.",
  icon: "success",
  confirmLabel: "OK",
  confirmTone: "primary",
};

export const CANCELLED_RESULT: MessageSpec = {
  title: "Action Cancelled",
  text: "Your file is safe.",
  icon: "error",
  confirmLabel: "OK",
  confirmTone: "primary",
};

export const AUTO_CLOSE_SECONDS = 2;
export const POSITION_TOAST_MS = 3000;
export const AJAX_DELAY_MS = 1200;
/** Altura da imagem do exemplo "Long Content", em px. */
export const LONG_CONTENT_HEIGHT_PX = 1000;

export const POSITION_ALERTS: Record<
  "top-start" | "top-end" | "bottom-start" | "bottom-end",
  { vertical: "top" | "bottom"; horizontal: "start" | "end" }
> = {
  "top-start": { vertical: "top", horizontal: "start" },
  "top-end": { vertical: "top", horizontal: "end" },
  "bottom-start": { vertical: "bottom", horizontal: "start" },
  "bottom-end": { vertical: "bottom", horizontal: "end" },
};

const T = (alertId: SweetAlertId, label: string, tone: ButtonTone): SweetAlertTrigger => ({ alertId, label, tone });

export const SWEET_ALERT_ROWS: SweetAlertRow[] = [
  {
    id: "basic",
    title: "Basic",
    description: "Displays a simple SweetAlert popup.",
    triggers: [T("basic", "Click me", "primary")],
  },
  {
    id: "title",
    title: "Title",
    description: "A popup with a title and supporting text.",
    triggers: [T("title", "Click Me", "primary")],
  },
  {
    id: "html",
    title: "HTML",
    description: "Shows a popup with custom HTML content.",
    triggers: [T("html", "Toggle HTML SweetAlert", "primary")],
  },
  {
    id: "states",
    title: "All States",
    description: "Examples of SweetAlert in different alert states.",
    triggers: [
      T("info", "Toggle Info", "info"),
      T("warning", "Toggle Warning", "warning"),
      T("error", "Toggle Error", "danger"),
      T("success", "Toggle Success", "success"),
      T("question", "Toggle Question", "primary"),
    ],
  },
  {
    id: "long",
    title: "Long Content",
    description: "A popup with extended content for demonstration.",
    triggers: [T("long-content", "Click Me", "secondary")],
  },
  {
    id: "confirm",
    title: "With Confirm Button",
    description: "A confirmation dialog with an attached action.",
    triggers: [T("confirm-button", "Click Me", "secondary")],
  },
  {
    id: "cancel",
    title: "With Cancel Button",
    description: "Includes cancel and confirm options with different actions.",
    triggers: [T("with-cancel", "Click Me", "secondary")],
  },
  {
    id: "image",
    title: "With Image Header (Logo)",
    description: "Custom popup with a logo or image header.",
    triggers: [T("image", "Click Me", "secondary")],
  },
  {
    id: "auto-close",
    title: "Auto Close",
    description: "Displays a popup that closes automatically after a timeout.",
    triggers: [T("auto-close", "Click Me", "secondary")],
  },
  {
    id: "position",
    title: "Position",
    description: "Shows the alert in different screen positions.",
    triggers: [
      T("top-start", "Top Start", "primary"),
      T("top-end", "Top End", "primary"),
      T("bottom-start", "Bottom Start", "primary"),
      T("bottom-end", "Bottom End", "primary"),
    ],
  },
  {
    id: "custom",
    title: "With Custom Padding, Background",
    description: "Popup with custom dimensions, padding, and background style.",
    triggers: [T("custom-padding", "Click Me", "secondary")],
  },
  {
    id: "ajax",
    title: "Ajax Request",
    description: "Demonstrates an alert with an Ajax request.",
    triggers: [T("ajax", "Click Me", "secondary")],
  },
];
