export type RecordItem = {
  id: string;
  title: string;
  owner: string;
  status: "open" | "progress" | "done";
  updatedAt: string;
  municipality: string;
};

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type Invoice = {
  id: string;
  number: string;
  amount: string;
  status: "paid" | "pending" | "overdue";
  date: string;
};

export type TaskItem = {
  id: string;
  title: string;
  status: "todo" | "doing" | "done";
  assignee: string;
  priority: "low" | "medium" | "high";
  due: string;
  tags: string[];
};

export const TASK_STATUS_LABEL: Record<TaskItem["status"], string> = {
  todo: "A fazer",
  doing: "Em progresso",
  done: "Concluída",
};

export type TicketItem = {
  id: string;
  subject: string;
  priority: "low" | "medium" | "high";
  status: "open" | "pending" | "closed";
  requester: string;
  updatedAt: string;
  channel: "email" | "chat" | "portal";
};

export type ProjectItem = {
  id: string;
  name: string;
  progress: number;
  owner: string;
  status: "active" | "paused" | "archived";
  due: string;
};

export type MailItem = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  unread: boolean;
  folder: "inbox" | "sent" | "drafts";
  time: string;
};

export type ChatThread = {
  id: string;
  name: string;
  lastMessage: string;
  unread: number;
};

export type FileKind = "folder" | "pdf" | "image" | "doc" | "sheet" | "video";

export type FileItem = {
  id: string;
  name: string;
  kind: FileKind;
  size: string;
  /** Pasta pai; `null` = raiz. */
  parentId: string | null;
  owner: string;
  updatedAt: string;
  shared?: boolean;
  /** Itens dentro da pasta (só folders). */
  itemCount?: number;
};

export const RECORDS: RecordItem[] = [
  { id: "r1", title: "Cadastro de lideranças — Teresina", owner: "Ana Silva", status: "progress", updatedAt: "Hoje", municipality: "Teresina" },
  { id: "r2", title: "Meta de votos — Parnaíba", owner: "João Lima", status: "open", updatedAt: "Ontem", municipality: "Parnaíba" },
  { id: "r3", title: "Agenda de campo — Picos", owner: "Maria Costa", status: "done", updatedAt: "2 dias", municipality: "Picos" },
  { id: "r4", title: "Demanda habitação — Floriano", owner: "Ana Silva", status: "open", updatedAt: "3 dias", municipality: "Floriano" },
  { id: "r5", title: "Cruzamento de urnas — Oeiras", owner: "Pedro Alves", status: "progress", updatedAt: "4 dias", municipality: "Oeiras" },
  { id: "r6", title: "Indicações — Barras", owner: "Lucia Mendes", status: "done", updatedAt: "1 sem", municipality: "Barras" },
];

export const TEAM: TeamMember[] = [
  { id: "t1", name: "Ana Silva", email: "ana@innova.com", role: "Admin" },
  { id: "t2", name: "João Lima", email: "joao@innova.com", role: "Editor" },
  { id: "t3", name: "Maria Costa", email: "maria@innova.com", role: "Viewer" },
  { id: "t4", name: "Pedro Alves", email: "pedro@innova.com", role: "Editor" },
];

export const INVOICES: Invoice[] = [
  { id: "i1", number: "INV-2041", amount: "R$ 1.290,00", status: "paid", date: "01/03/2026" },
  { id: "i2", number: "INV-2042", amount: "R$ 1.290,00", status: "pending", date: "01/04/2026" },
  { id: "i3", number: "INV-2043", amount: "R$ 890,00", status: "overdue", date: "01/02/2026" },
];

export const TASKS: TaskItem[] = [
  {
    id: "k1",
    title: "Revisar DESIGN.md Apple",
    status: "doing",
    assignee: "Ana",
    priority: "high",
    due: "Hoje",
    tags: ["DS", "Docs"],
  },
  {
    id: "k2",
    title: "Publicar tokens no flare-app",
    status: "todo",
    assignee: "João",
    priority: "medium",
    due: "Amanhã",
    tags: ["Tokens"],
  },
  {
    id: "k3",
    title: "QA das telas Auth",
    status: "done",
    assignee: "Maria",
    priority: "medium",
    due: "Ontem",
    tags: ["QA", "Auth"],
  },
  {
    id: "k4",
    title: "Mock de mailbox",
    status: "todo",
    assignee: "Pedro",
    priority: "low",
    due: "Sex",
    tags: ["Módulos"],
  },
  {
    id: "k5",
    title: "Kanban com filtros",
    status: "doing",
    assignee: "Ana",
    priority: "high",
    due: "Hoje",
    tags: ["Tasks"],
  },
  {
    id: "k6",
    title: "Breadcrumbs no shell",
    status: "done",
    assignee: "João",
    priority: "low",
    due: "Seg",
    tags: ["Shell"],
  },
];

export const TICKETS: TicketItem[] = [
  {
    id: "x1",
    subject: "Erro ao filtrar registros",
    priority: "high",
    status: "open",
    requester: "Pedro Alves",
    updatedAt: "há 20 min",
    channel: "portal",
  },
  {
    id: "x2",
    subject: "Dúvida sobre convites",
    priority: "medium",
    status: "pending",
    requester: "Maria Costa",
    updatedAt: "há 2 h",
    channel: "email",
  },
  {
    id: "x3",
    subject: "Exportação CSV",
    priority: "low",
    status: "closed",
    requester: "João Lima",
    updatedAt: "ontem",
    channel: "chat",
  },
  {
    id: "x4",
    subject: "Timeout no dashboard",
    priority: "high",
    status: "open",
    requester: "Lucia Mendes",
    updatedAt: "há 5 min",
    channel: "portal",
  },
  {
    id: "x5",
    subject: "Permissão de billing",
    priority: "medium",
    status: "closed",
    requester: "Ana Silva",
    updatedAt: "2 dias",
    channel: "email",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    name: "Pulse Suite",
    progress: 72,
    owner: "Ana Silva",
    status: "active",
    due: "30/04/2026",
  },
  {
    id: "p2",
    name: "Legis Gabinete",
    progress: 45,
    owner: "João Lima",
    status: "active",
    due: "15/05/2026",
  },
  {
    id: "p3",
    name: "Flare Campo",
    progress: 18,
    owner: "Maria Costa",
    status: "paused",
    due: "01/06/2026",
  },
  {
    id: "p4",
    name: "Focus Prioridades",
    progress: 100,
    owner: "Pedro Alves",
    status: "archived",
    due: "10/02/2026",
  },
];

export const MAILS: MailItem[] = [
  {
    id: "m1",
    from: "Produto Innova",
    subject: "Release do DS Apple",
    preview: "Tokens Tailwind v4 e showcase…",
    unread: true,
    folder: "inbox",
    time: "09:14",
  },
  {
    id: "m2",
    from: "Suporte",
    subject: "Seu ticket #x1",
    preview: "Estamos investigando o filtro…",
    unread: true,
    folder: "inbox",
    time: "08:02",
  },
  {
    id: "m3",
    from: "RH",
    subject: "Convite de onboarding",
    preview: "Bem-vindo ao time Pulse…",
    unread: false,
    folder: "inbox",
    time: "Ontem",
  },
  {
    id: "m4",
    from: "Você",
    subject: "Re: Tokens no flare-app",
    preview: "Segue o pacote atualizado…",
    unread: false,
    folder: "sent",
    time: "Ontem",
  },
  {
    id: "m5",
    from: "Você",
    subject: "Rascunho — demo store",
    preview: "Checklist da landing…",
    unread: false,
    folder: "drafts",
    time: "Seg",
  },
];

export const TICKET_COMMENTS = [
  { id: "c1", author: "Pedro Alves", body: "Reproduzi no Chrome 122.", time: "há 18 min" },
  { id: "c2", author: "Ana Silva", body: "Parece regressão do filtro de município.", time: "há 12 min" },
  { id: "c3", author: "João Lima", body: "Abri PR com o fix no Select.", time: "há 4 min" },
];

export const CHATS: ChatThread[] = [
  { id: "c1", name: "Time Design", lastMessage: "Vamos fechar o AppShell?", unread: 2 },
  { id: "c2", name: "Ana Silva", lastMessage: "Login mock ok.", unread: 0 },
  { id: "c3", name: "Ops", lastMessage: "Deploy em homologação.", unread: 1 },
];

export const FILES: FileItem[] = [
  {
    id: "folder-brand",
    name: "Brand",
    kind: "folder",
    size: "—",
    parentId: null,
    owner: "Ana Silva",
    updatedAt: "Hoje",
    shared: true,
    itemCount: 4,
  },
  {
    id: "folder-legal",
    name: "Jurídico",
    kind: "folder",
    size: "—",
    parentId: null,
    owner: "João Lima",
    updatedAt: "Ontem",
    itemCount: 3,
  },
  {
    id: "folder-campaign",
    name: "Campanha 2026",
    kind: "folder",
    size: "—",
    parentId: null,
    owner: "Maria Costa",
    updatedAt: "2 dias",
    shared: true,
    itemCount: 5,
  },
  {
    id: "f-design",
    name: "DESIGN.md",
    kind: "doc",
    size: "37 KB",
    parentId: null,
    owner: "Ana Silva",
    updatedAt: "Hoje",
  },
  {
    id: "f-tokens",
    name: "tokens.css",
    kind: "doc",
    size: "8 KB",
    parentId: null,
    owner: "Ana Silva",
    updatedAt: "Ontem",
  },
  {
    id: "f-invoice",
    name: "invoice-2041.pdf",
    kind: "pdf",
    size: "112 KB",
    parentId: null,
    owner: "Pedro Alves",
    updatedAt: "3 dias",
    shared: true,
  },
  {
    id: "f-hero",
    name: "hero.webp",
    kind: "image",
    size: "240 KB",
    parentId: "folder-brand",
    owner: "Ana Silva",
    updatedAt: "Hoje",
  },
  {
    id: "f-mark",
    name: "lumen-mark.svg",
    kind: "image",
    size: "4 KB",
    parentId: "folder-brand",
    owner: "Ana Silva",
    updatedAt: "Hoje",
  },
  {
    id: "f-logo",
    name: "lumen-logo.svg",
    kind: "image",
    size: "6 KB",
    parentId: "folder-brand",
    owner: "Ana Silva",
    updatedAt: "Ontem",
  },
  {
    id: "f-favicon",
    name: "favicon.svg",
    kind: "image",
    size: "2 KB",
    parentId: "folder-brand",
    owner: "Ana Silva",
    updatedAt: "Ontem",
  },
  {
    id: "f-contrato",
    name: "Contrato-master.pdf",
    kind: "pdf",
    size: "890 KB",
    parentId: "folder-legal",
    owner: "João Lima",
    updatedAt: "Ontem",
  },
  {
    id: "f-nda",
    name: "NDA-parceiros.pdf",
    kind: "pdf",
    size: "210 KB",
    parentId: "folder-legal",
    owner: "João Lima",
    updatedAt: "1 sem",
  },
  {
    id: "f-ata",
    name: "Ata-conselho.docx",
    kind: "doc",
    size: "48 KB",
    parentId: "folder-legal",
    owner: "Maria Costa",
    updatedAt: "2 sem",
  },
  {
    id: "f-brief",
    name: "Briefing-campanha.docx",
    kind: "doc",
    size: "64 KB",
    parentId: "folder-campaign",
    owner: "Maria Costa",
    updatedAt: "2 dias",
  },
  {
    id: "f-planilha",
    name: "Metas-municipios.xlsx",
    kind: "sheet",
    size: "156 KB",
    parentId: "folder-campaign",
    owner: "Pedro Alves",
    updatedAt: "2 dias",
  },
  {
    id: "f-spot",
    name: "Spot-radio.mp4",
    kind: "video",
    size: "18 MB",
    parentId: "folder-campaign",
    owner: "Lucia Mendes",
    updatedAt: "4 dias",
  },
  {
    id: "f-cartaz",
    name: "Cartaz-A3.png",
    kind: "image",
    size: "1.2 MB",
    parentId: "folder-campaign",
    owner: "Ana Silva",
    updatedAt: "5 dias",
  },
  {
    id: "f-cronograma",
    name: "Cronograma.pdf",
    kind: "pdf",
    size: "320 KB",
    parentId: "folder-campaign",
    owner: "Maria Costa",
    updatedAt: "1 sem",
  },
];

export const FILES_STORAGE = {
  usedGb: 18.4,
  totalGb: 50,
  folders: 3,
  files: 15,
};

export const ACTIVITY = [
  "Ana atualizou o registro Cadastro de lideranças",
  "João convidou Maria Costa",
  "Fatura INV-2042 gerada",
  "Ticket #x1 aberto por Pedro",
];

export const CALENDAR_EVENTS: Record<number, string[]> = {
  3: ["Kickoff Pulse"],
  9: ["Review DS"],
  14: ["Demo Store"],
  21: ["QA Auth"],
  27: ["Release showcase"],
};
