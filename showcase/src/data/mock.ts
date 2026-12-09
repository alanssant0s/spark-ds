export type RecordItem = {
  id: string;
  title: string;
  owner: string;
  status: "open" | "progress" | "done";
  updatedAt: string;
  /** Days ago — used for table sorting. */
  updatedSort: number;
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
  /** Numeric BRL amount for sorting. */
  amountValue: number;
  status: "paid" | "pending" | "overdue";
  date: string;
  /** YYYY-MM-DD for sorting. */
  dateSort: string;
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

export const RECORD_STATUS_SORT: Record<RecordItem["status"], number> = {
  open: 0,
  progress: 1,
  done: 2,
};

export const RECORDS: RecordItem[] = [
  { id: "r1", title: "Cadastro de lideranças — Teresina", owner: "Ana Silva", status: "progress", updatedAt: "Hoje", updatedSort: 0, municipality: "Teresina" },
  { id: "r2", title: "Meta de votos — Parnaíba", owner: "João Lima", status: "open", updatedAt: "Ontem", updatedSort: 1, municipality: "Parnaíba" },
  { id: "r3", title: "Agenda de campo — Picos", owner: "Maria Costa", status: "done", updatedAt: "2 dias", updatedSort: 2, municipality: "Picos" },
  { id: "r4", title: "Demanda habitação — Floriano", owner: "Ana Silva", status: "open", updatedAt: "3 dias", updatedSort: 3, municipality: "Floriano" },
  { id: "r5", title: "Cruzamento de urnas — Oeiras", owner: "Pedro Alves", status: "progress", updatedAt: "4 dias", updatedSort: 4, municipality: "Oeiras" },
  { id: "r6", title: "Indicações — Barras", owner: "Lucia Mendes", status: "done", updatedAt: "1 sem", updatedSort: 7, municipality: "Barras" },
  { id: "r7", title: "Mapeamento de zona — Piripiri", owner: "Carlos Nunes", status: "open", updatedAt: "Hoje", updatedSort: 0, municipality: "Piripiri" },
  { id: "r8", title: "Apoio logístico — Campo Maior", owner: "Beatriz Rocha", status: "progress", updatedAt: "Ontem", updatedSort: 1, municipality: "Campo Maior" },
  { id: "r9", title: "Mutirão de cadastro — União", owner: "Ana Silva", status: "open", updatedAt: "2 dias", updatedSort: 2, municipality: "União" },
  { id: "r10", title: "Relatório de cobertura — Altos", owner: "João Lima", status: "done", updatedAt: "5 dias", updatedSort: 5, municipality: "Altos" },
  { id: "r11", title: "Capacitação de lideranças — Valença", owner: "Maria Costa", status: "progress", updatedAt: "3 dias", updatedSort: 3, municipality: "Valença do Piauí" },
  { id: "r12", title: "Agenda com prefeitos — Amarante", owner: "Pedro Alves", status: "open", updatedAt: "Hoje", updatedSort: 0, municipality: "Amarante" },
  { id: "r13", title: "Apuração simulada — Esperantina", owner: "Lucia Mendes", status: "done", updatedAt: "1 sem", updatedSort: 7, municipality: "Esperantina" },
  { id: "r14", title: "Demanda asfalto — José de Freitas", owner: "Carlos Nunes", status: "progress", updatedAt: "Ontem", updatedSort: 1, municipality: "José de Freitas" },
  { id: "r15", title: "Cadastro rural — Pedro II", owner: "Beatriz Rocha", status: "open", updatedAt: "4 dias", updatedSort: 4, municipality: "Pedro II" },
  { id: "r16", title: "Evento de base — São Raimundo", owner: "Ana Silva", status: "done", updatedAt: "2 sem", updatedSort: 14, municipality: "São Raimundo Nonato" },
  { id: "r17", title: "Pesquisa rápida — Bom Jesus", owner: "João Lima", status: "progress", updatedAt: "Hoje", updatedSort: 0, municipality: "Bom Jesus" },
  { id: "r18", title: "Indicação de cargo — Uruçuí", owner: "Maria Costa", status: "open", updatedAt: "6 dias", updatedSort: 6, municipality: "Uruçuí" },
];

export const TEAM: TeamMember[] = [
  { id: "t1", name: "Ana Silva", email: "ana@innova.com", role: "Admin" },
  { id: "t2", name: "João Lima", email: "joao@innova.com", role: "Editor" },
  { id: "t3", name: "Maria Costa", email: "maria@innova.com", role: "Viewer" },
  { id: "t4", name: "Pedro Alves", email: "pedro@innova.com", role: "Editor" },
  { id: "t5", name: "Lucia Mendes", email: "lucia@innova.com", role: "Editor" },
  { id: "t6", name: "Carlos Nunes", email: "carlos@innova.com", role: "Viewer" },
  { id: "t7", name: "Beatriz Rocha", email: "beatriz@innova.com", role: "Admin" },
  { id: "t8", name: "Diego Martins", email: "diego@innova.com", role: "Editor" },
  { id: "t9", name: "Fernanda Dias", email: "fernanda@innova.com", role: "Viewer" },
  { id: "t10", name: "Gustavo Reis", email: "gustavo@innova.com", role: "Editor" },
];

export const INVOICES: Invoice[] = [
  { id: "i1", number: "INV-2041", amount: "R$ 1.290,00", amountValue: 1290, status: "paid", date: "01/03/2026", dateSort: "2026-03-01" },
  { id: "i2", number: "INV-2042", amount: "R$ 1.290,00", amountValue: 1290, status: "pending", date: "01/04/2026", dateSort: "2026-04-01" },
  { id: "i3", number: "INV-2043", amount: "R$ 890,00", amountValue: 890, status: "overdue", date: "01/02/2026", dateSort: "2026-02-01" },
  { id: "i4", number: "INV-2044", amount: "R$ 2.450,00", amountValue: 2450, status: "paid", date: "01/05/2026", dateSort: "2026-05-01" },
  { id: "i5", number: "INV-2045", amount: "R$ 640,00", amountValue: 640, status: "pending", date: "15/05/2026", dateSort: "2026-05-15" },
  { id: "i6", number: "INV-2046", amount: "R$ 3.100,00", amountValue: 3100, status: "overdue", date: "12/01/2026", dateSort: "2026-01-12" },
  { id: "i7", number: "INV-2047", amount: "R$ 1.850,00", amountValue: 1850, status: "paid", date: "20/04/2026", dateSort: "2026-04-20" },
  { id: "i8", number: "INV-2048", amount: "R$ 990,00", amountValue: 990, status: "pending", date: "01/06/2026", dateSort: "2026-06-01" },
];

export const TASK_PRIORITY_SORT: Record<TaskItem["priority"], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const TASK_STATUS_SORT: Record<TaskItem["status"], number> = {
  todo: 0,
  doing: 1,
  done: 2,
};

export const TASKS: TaskItem[] = [
  { id: "k1", title: "Revisar DESIGN.md Apple", status: "doing", assignee: "Ana", priority: "high", due: "Hoje", tags: ["DS", "Docs"] },
  { id: "k2", title: "Publicar tokens no flare-app", status: "todo", assignee: "João", priority: "medium", due: "Amanhã", tags: ["Tokens"] },
  { id: "k3", title: "QA das telas Auth", status: "done", assignee: "Maria", priority: "medium", due: "Ontem", tags: ["QA", "Auth"] },
  { id: "k4", title: "Mock de mailbox", status: "todo", assignee: "Pedro", priority: "low", due: "Sex", tags: ["Módulos"] },
  { id: "k5", title: "Kanban com filtros", status: "doing", assignee: "Ana", priority: "high", due: "Hoje", tags: ["Tasks"] },
  { id: "k6", title: "Breadcrumbs no shell", status: "done", assignee: "João", priority: "low", due: "Seg", tags: ["Shell"] },
  { id: "k7", title: "StatCard com hint", status: "doing", assignee: "Lucia", priority: "medium", due: "Amanhã", tags: ["Data"] },
  { id: "k8", title: "Ordenação na Table", status: "todo", assignee: "Carlos", priority: "high", due: "Hoje", tags: ["Table"] },
  { id: "k9", title: "Dark surface contrast", status: "done", assignee: "Beatriz", priority: "high", due: "Ontem", tags: ["A11y"] },
  { id: "k10", title: "Files grid polish", status: "todo", assignee: "Diego", priority: "medium", due: "Qui", tags: ["Files"] },
  { id: "k11", title: "Toast sem borda", status: "done", assignee: "Fernanda", priority: "low", due: "Seg", tags: ["Feedback"] },
  { id: "k12", title: "Ops dashboard KPIs", status: "doing", assignee: "Gustavo", priority: "high", due: "Amanhã", tags: ["Dash"] },
];

export const TICKET_PRIORITY_SORT: Record<TicketItem["priority"], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const TICKET_STATUS_SORT: Record<TicketItem["status"], number> = {
  open: 0,
  pending: 1,
  closed: 2,
};

export const TICKETS: TicketItem[] = [
  { id: "x1", subject: "Erro ao filtrar registros", priority: "high", status: "open", requester: "Pedro Alves", updatedAt: "há 20 min", channel: "portal" },
  { id: "x2", subject: "Dúvida sobre convites", priority: "medium", status: "pending", requester: "Maria Costa", updatedAt: "há 2 h", channel: "email" },
  { id: "x3", subject: "Exportação CSV", priority: "low", status: "closed", requester: "João Lima", updatedAt: "ontem", channel: "chat" },
  { id: "x4", subject: "Timeout no dashboard", priority: "high", status: "open", requester: "Lucia Mendes", updatedAt: "há 5 min", channel: "portal" },
  { id: "x5", subject: "Permissão de billing", priority: "medium", status: "closed", requester: "Ana Silva", updatedAt: "2 dias", channel: "email" },
  { id: "x6", subject: "Avatar sem contraste no chrome", priority: "high", status: "open", requester: "Carlos Nunes", updatedAt: "há 40 min", channel: "portal" },
  { id: "x7", subject: "Paginação some no mobile", priority: "medium", status: "pending", requester: "Beatriz Rocha", updatedAt: "há 3 h", channel: "chat" },
  { id: "x8", subject: "Select fecha ao scroll", priority: "low", status: "open", requester: "Diego Martins", updatedAt: "ontem", channel: "email" },
  { id: "x9", subject: "Modal corta no Safari", priority: "high", status: "pending", requester: "Fernanda Dias", updatedAt: "há 1 h", channel: "portal" },
  { id: "x10", subject: "Sparkline some no dark", priority: "medium", status: "closed", requester: "Gustavo Reis", updatedAt: "3 dias", channel: "chat" },
  { id: "x11", subject: "Upload de PDF falha", priority: "high", status: "open", requester: "Ana Silva", updatedAt: "há 12 min", channel: "portal" },
  { id: "x12", subject: "Convite expirado sem aviso", priority: "low", status: "pending", requester: "João Lima", updatedAt: "4 dias", channel: "email" },
];

export const PROJECTS: ProjectItem[] = [
  { id: "p1", name: "Pulse Suite", progress: 72, owner: "Ana Silva", status: "active", due: "30/04/2026" },
  { id: "p2", name: "Legis Gabinete", progress: 45, owner: "João Lima", status: "active", due: "15/05/2026" },
  { id: "p3", name: "Flare Campo", progress: 18, owner: "Maria Costa", status: "paused", due: "01/06/2026" },
  { id: "p4", name: "Focus Prioridades", progress: 100, owner: "Pedro Alves", status: "archived", due: "10/02/2026" },
  { id: "p5", name: "Lumen Showcase", progress: 88, owner: "Beatriz Rocha", status: "active", due: "20/04/2026" },
  { id: "p6", name: "Ops Command", progress: 33, owner: "Carlos Nunes", status: "active", due: "08/06/2026" },
  { id: "p7", name: "Billing Hub", progress: 61, owner: "Lucia Mendes", status: "paused", due: "22/05/2026" },
  { id: "p8", name: "Mail Sync", progress: 12, owner: "Diego Martins", status: "active", due: "30/06/2026" },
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
