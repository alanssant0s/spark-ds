/** Tipos compartilhados pelas telas da família "work" (projetos, tarefas, todo, issues...). */

/** Paleta semântica do Spark; mapeada para tokens `ds-*` em `screens/work/parts/tones.ts`. */
export type WorkTone = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "dark";

export type Priority = "High" | "Medium" | "Low";

/** Status usados nas listas de tarefas (task list e todo). */
export type TaskStatus =
  | "New"
  | "Pending"
  | "In Progress"
  | "In Review"
  | "Scheduled"
  | "Urgent"
  | "Completed"
  | "Cancelled";

export type Member = {
  id: string;
  name: string;
  role: string;
};

/** Contagem "feito/total" exibida em projetos e tarefas (ex.: 18/60). */
export type Progress = {
  done: number;
  total: number;
};

export type FileKind = "document" | "audio" | "archive" | "image" | "video" | "code";

export type ProjectFile = {
  name: string;
  size: string;
  kind: FileKind;
};

export type CommentNode = {
  id: string;
  author: string;
  postedAt: string;
  /** Texto simples; `linkLabel` marca um trecho renderizado como link. */
  body: string;
  linkLabel?: string;
  replies?: CommentNode[];
};

export type ActivityEntry = {
  id: string;
  author: string;
  text: string;
  /** Linha de data longa ("Today 10:15 am - 24 Apr, 2025"). */
  when: string;
  relative: string;
  /** Ação opcional (ex.: "View") ou citação de mensagem. */
  linkLabel?: string;
  quote?: string;
};
