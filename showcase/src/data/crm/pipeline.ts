import type { IsoDate, PhotoKey, Tone } from "./types";

export type PipelineStageId = "lead" | "negotiation" | "won" | "lost";

/** `open` mostra comentários/tarefas no cartão; `won` e `lost` mostram o resultado. */
export type PipelineStageKind = "open" | "won" | "lost";

export type PipelineStage = {
  id: PipelineStageId;
  title: string;
  tone: Tone;
  kind: PipelineStageKind;
};

export type PipelineDeal = {
  id: string;
  stage: PipelineStageId;
  title: string;
  company: string;
  owner: string;
  dueDate: IsoDate;
  /** Texto exato da data quando o Paces não usa o formato padrão (`5 Jul, 2025`). */
  dueLabel?: string;
  comments?: number;
  tasks?: number;
  /** Valor em USD. */
  value: number;
};

export const PIPELINE_STAGES: readonly PipelineStage[] = [
  { id: "lead", title: "Lead", tone: "warning", kind: "open" },
  { id: "negotiation", title: "Negotiation", tone: "info", kind: "open" },
  { id: "won", title: "Won", tone: "success", kind: "won" },
  { id: "lost", title: "Lost", tone: "danger", kind: "lost" },
];

export const PIPELINE_DEALS: PipelineDeal[] = [
  { id: "pipe-01", stage: "lead", title: "AI Analytics Dashboard", company: "Amazon Web Services", owner: "Mark Allen", dueDate: "2025-05-30", comments: 2, tasks: 3, value: 95000 },
  { id: "pipe-02", stage: "lead", title: "Mobile App Redesign", company: "ByteCraft Studios", owner: "Davi Moura", dueDate: "2025-06-12", comments: 1, tasks: 5, value: 72000 },
  { id: "pipe-03", stage: "lead", title: "Website Revamp", company: "NextGen UI", owner: "Celia Leal", dueDate: "2025-06-18", comments: 4, tasks: 2, value: 45500 },
  { id: "pipe-04", stage: "lead", title: "Campaign Strategy", company: "Visionary Labs", owner: "Anita Leal", dueDate: "2025-07-05", dueLabel: "5 Jul, 2025", comments: 0, tasks: 1, value: 23000 },
  { id: "pipe-05", stage: "negotiation", title: "Product Demo Scheduling", company: "Innovexa", owner: "Iris Leal", dueDate: "2025-07-15", comments: 3, tasks: 4, value: 18750 },
  { id: "pipe-06", stage: "negotiation", title: "CRM Integration Task", company: "CoreSync Ltd.", owner: "Levi Farias", dueDate: "2025-07-22", comments: 1, tasks: 2, value: 39900 },
  { id: "pipe-07", stage: "won", title: "Enterprise License Upgrade", company: "Zentrix Corp", owner: "Denis Moura", dueDate: "2025-07-01", value: 120000 },
  { id: "pipe-08", stage: "won", title: "Custom CRM Implementation", company: "DeltaSoft", owner: "Mark J.", dueDate: "2025-06-28", value: 89500 },
  { id: "pipe-09", stage: "won", title: "API Subscription Expansion", company: "Netwise Solutions", owner: "Raj Patel", dueDate: "2025-06-25", value: 58000 },
  { id: "pipe-10", stage: "won", title: "Annual Cloud Retainer", company: "SkyVault Inc.", owner: "Lina Farias", dueDate: "2025-06-21", value: 135000 },
  { id: "pipe-11", stage: "won", title: "Marketing Automation Deal", company: "CloudReach", owner: "Mohit Chauhan", dueDate: "2025-06-18", value: 62500 },
  { id: "pipe-12", stage: "lost", title: "E-commerce Platform Proposal", company: "QuickCart", owner: "Julia Mason", dueDate: "2025-07-14", value: 55000 },
  { id: "pipe-13", stage: "lost", title: "Social Media Integration Deal", company: "BuzzPro Media", owner: "Dora Leal", dueDate: "2025-07-10", value: 38400 },
];

/** Foto do tema de cada responsável (`public/images/users`). */
export const OWNER_PHOTO: Readonly<Record<string, PhotoKey>> = {
  "Davi Moura": "user-2",
  "Levi Farias": "user-9",
  "Celia Leal": "user-5",
  "Dora Leal": "user-8",
  "Julia Mason": "user-7",
  "Mark Allen": "user-4",
  "Mark J.": "user-2",
  "Mohit Chauhan": "user-6",
  "Iris Leal": "user-8",
  "Raj Patel": "user-3",
  "Anita Leal": "user-6",
  "Denis Moura": "user-1",
  "Lina Farias": "user-5",
};
