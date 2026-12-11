import type { Priority, TaskStatus, WorkTone } from "@/data/work/types";

/** Fundo sólido + texto legível (selos "solid", ícones coloridos). */
export const TONE_SOLID: Record<WorkTone, string> = {
  primary: "bg-ds-primary text-ds-on-primary",
  secondary: "bg-ds-secondary text-ds-on-primary",
  success: "bg-ds-success text-ds-on-primary",
  info: "bg-ds-info text-ds-on-primary",
  warning: "bg-ds-warning text-ds-on-primary",
  danger: "bg-ds-danger text-ds-on-primary",
  dark: "bg-ds-surface-black text-ds-on-dark",
};

/** Fundo suave + texto do tom (selos "soft" do Spark: `bg-x/15 text-x`). */
export const TONE_SOFT: Record<WorkTone, string> = {
  primary: "bg-ds-primary/15 text-ds-primary",
  secondary: "bg-ds-secondary/15 text-ds-secondary",
  success: "bg-ds-success/15 text-ds-success",
  info: "bg-ds-info/15 text-ds-info",
  warning: "bg-ds-warning/15 text-ds-warning",
  danger: "bg-ds-danger/15 text-ds-danger",
  dark: "bg-ds-surface-pearl text-ds-ink-muted-48",
};

/** Contorno + texto do tom (selos de status da lista de tarefas). */
export const TONE_OUTLINE: Record<WorkTone, string> = {
  primary: "border-ds-primary text-ds-primary",
  secondary: "border-ds-secondary text-ds-secondary",
  success: "border-ds-success text-ds-success",
  info: "border-ds-info text-ds-info",
  warning: "border-ds-warning text-ds-warning",
  danger: "border-ds-danger text-ds-danger",
  dark: "border-ds-ink text-ds-ink",
};

/** Cor de preenchimento de barras de progresso. */
export const TONE_BAR: Record<WorkTone, string> = {
  primary: "bg-ds-primary",
  secondary: "bg-ds-secondary",
  success: "bg-ds-success",
  info: "bg-ds-info",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  dark: "bg-ds-surface-black",
};

/** Cor só do texto (valores destacados). */
export const TONE_TEXT: Record<WorkTone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  info: "text-ds-info",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  dark: "text-ds-ink",
};

export const PRIORITY_TONE: Record<Priority, WorkTone> = {
  High: "danger",
  Medium: "warning",
  Low: "success",
};

/** Tom do selo de status nas listas de tarefas e no Todo. */
export const TASK_STATUS_TONE: Record<TaskStatus, WorkTone> = {
  New: "warning",
  Pending: "warning",
  "In Progress": "success",
  "In Review": "warning",
  Scheduled: "primary",
  Urgent: "danger",
  Completed: "success",
  Cancelled: "danger",
};

/** Só o fundo suave (sem cor de texto): notas coloridas do Pin Board. */
export const TONE_SOFT_BG: Record<WorkTone, string> = {
  primary: "bg-ds-primary-soft",
  secondary: "bg-ds-secondary-soft",
  success: "bg-ds-success-soft",
  info: "bg-ds-info-soft",
  warning: "bg-ds-warning-soft",
  danger: "bg-ds-danger-soft",
  dark: "bg-ds-surface-pearl",
};
