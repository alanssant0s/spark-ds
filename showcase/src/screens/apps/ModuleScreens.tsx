import { useMemo, useState, type ChangeEvent } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Chip,
  EmptyState,
  Modal,
  PageHeader,
  ProgressBar,
  SearchInput,
  Select,
  StatCard,
  Table,
  Tabs,
  TabPanel,
  Text,
  TextArea,
  TextField,
  Toast,
  type BadgeTone,
  type TableColumn,
} from "@innova/design-system";
import {
  CALENDAR_EVENTS,
  CHATS,
  FILES,
  MAILS,
  PROJECTS,
  TASKS,
  TASK_STATUS_LABEL,
  TICKET_COMMENTS,
  TICKETS,
  type ProjectItem,
  type TaskItem,
  type TicketItem,
} from "../../data/mock";
import type { Navigate } from "../../navigation/types";
import { TasksKanbanBoard } from "./TasksKanbanBoard";

type TasksView = "board" | "list";
type MailFolder = "inbox" | "sent" | "drafts";
type TicketsView = "queue" | "resolved";
type ProjectsView = "active" | "archive";

const PRIORITY_TONE: Record<TaskItem["priority"], BadgeTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

function TaskComposer({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nova task"
      footer={
        <>
          <Button variant="pearl" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={onCreate}>
            Criar
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <TextField label="Título" placeholder="Ex.: Revisar mailbox" />
        <Select
          label="Prioridade"
          options={[
            { value: "high", label: "Alta" },
            { value: "medium", label: "Média" },
            { value: "low", label: "Baixa" },
          ]}
          defaultValue="medium"
        />
        <TextField label="Assignee" placeholder="Ana Silva" />
        <TextArea label="Notas" placeholder="Contexto opcional" />
      </div>
    </Modal>
  );
}

export function TasksPage({
  view,
  onNavigate,
}: {
  view: TasksView;
  onNavigate: Navigate;
}) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Task criada (mock).");
  const [tasks, setTasks] = useState<TaskItem[]>(() => TASKS.map((task) => ({ ...task })));
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TaskItem["status"]>("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | TaskItem["priority"]>("all");

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      // Board already groups by status — status chips only apply on list view.
      if (view === "list" && statusFilter !== "all" && task.status !== statusFilter) {
        return false;
      }
      if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.assignee.toLowerCase().includes(q) ||
        task.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [priorityFilter, query, statusFilter, tasks, view]);

  const moveTask = (taskId: string, status: TaskItem["status"]) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.status === status) return;
    setTasks((current) =>
      current.map((item) => (item.id === taskId ? { ...item, status } : item)),
    );
    setToastMessage(`Movida para ${TASK_STATUS_LABEL[status]}.`);
    setToast(true);
  };

  const columns: TableColumn<TaskItem>[] = [
    {
      key: "title",
      header: "Task",
      primary: true,
      render: (row) => (
        <div>
          <Text variant="body-strong">{row.title}</Text>
          <div className="mt-1 flex flex-wrap gap-1">
            {row.tags.map((tag) => (
              <Badge key={tag} tone="neutral">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      ),
    },
    {
      key: "assignee",
      header: "Assignee",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.assignee} size="sm" />
          <Text variant="body">{row.assignee}</Text>
        </div>
      ),
    },
    {
      key: "priority",
      header: "Prioridade",
      render: (row) => <Badge tone={PRIORITY_TONE[row.priority]}>{row.priority}</Badge>,
    },
    {
      key: "due",
      header: "Prazo",
      align: "right",
      render: (row) => (
        <Text variant="caption" tone="muted-48">
          {row.due}
        </Text>
      ),
    },
    {
      key: "status",
      header: "Status",
      align: "right",
      render: (row) => {
        const tone: BadgeTone =
          row.status === "done" ? "success" : row.status === "doing" ? "primary" : "neutral";
        return <Badge tone={tone}>{TASK_STATUS_LABEL[row.status]}</Badge>;
      },
    },
  ];

  return (
    <div>
      <PageHeader
        title="Tasks"
        description="Kanban com drag and drop, lista e filtros."
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            Nova task
          </Button>
        }
      />

      <Tabs
        className="mb-ds-md"
        items={[
          { id: "board", label: "Board" },
          { id: "list", label: "Lista" },
        ]}
        value={view}
        onChange={(next) => onNavigate(next === "board" ? "tasks-board" : "tasks-list")}
      />

      <div className="mb-ds-lg flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          className="w-full max-w-sm"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
          placeholder="Buscar task, assignee ou tag"
        />
        <div className="flex flex-wrap items-center gap-2">
          {view === "list"
            ? (["all", "todo", "doing", "done"] as const).map((status) => (
                <Chip
                  key={status}
                  selected={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                  className="!px-3 !py-1.5"
                >
                  {status === "all" ? "Todos" : TASK_STATUS_LABEL[status]}
                </Chip>
              ))
            : null}
          {(
            [
              { value: "all", label: "Prioridade" },
              { value: "high", label: "Alta" },
              { value: "medium", label: "Média" },
              { value: "low", label: "Baixa" },
            ] as const
          ).map((item) => (
            <Chip
              key={item.value}
              selected={priorityFilter === item.value}
              onClick={() => setPriorityFilter(item.value)}
              className="!px-3 !py-1.5"
            >
              {item.label}
            </Chip>
          ))}
        </div>
      </div>

      {filtered.length === 0 && view === "list" ? (
        <EmptyState
          title="Nenhuma task"
          description="Ajuste os filtros ou crie uma nova task."
          action={
            <Button variant="primary" onClick={() => setOpen(true)}>
              Nova task
            </Button>
          }
        />
      ) : view === "board" ? (
        <TasksKanbanBoard tasks={filtered} onMove={moveTask} />
      ) : (
        <Table columns={columns} rows={filtered} rowKey={(row) => row.id} />
      )}

      <TaskComposer
        open={open}
        onClose={() => setOpen(false)}
        onCreate={() => {
          setOpen(false);
          setToastMessage("Task criada (mock).");
          setToast(true);
        }}
      />
      <Toast open={toast} message={toastMessage} tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function CalendarPage() {
  const [selectedDay, setSelectedDay] = useState(9);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const events = CALENDAR_EVENTS[selectedDay] ?? [];

  return (
    <div>
      <PageHeader
        title="Calendar"
        description="Grade mensal com painel do dia — março 2026."
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            Novo evento
          </Button>
        }
      />
      <div className="grid gap-ds-lg lg:grid-cols-[1.4fr_0.8fr]">
        <div className="grid grid-cols-7 gap-2">
          {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => (
            <Text key={day} variant="caption-strong" tone="muted-80" className="px-2 py-1">
              {day}
            </Text>
          ))}
          {days.map((day) => {
            const dayEvents = CALENDAR_EVENTS[day] ?? [];
            const selected = day === selectedDay;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`min-h-24 rounded-ds-md border p-2 text-left transition ${
                  selected
                    ? "border-ds-primary bg-ds-primary/5"
                    : "border-ds-hairline bg-ds-canvas hover:bg-ds-surface-pearl"
                }`}
              >
                <Text variant="caption">{day}</Text>
                {dayEvents.slice(0, 2).map((event) => (
                  <Text key={event} variant="fine-print" tone="primary" className="mt-1 block truncate">
                    {event}
                  </Text>
                ))}
                {dayEvents.length > 2 ? (
                  <Text variant="fine-print" tone="muted-48" className="mt-1 block">
                    +{dayEvents.length - 2}
                  </Text>
                ) : null}
              </button>
            );
          })}
        </div>
        <aside className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg">
          <Text variant="tagline">Dia {selectedDay}</Text>
          <Text variant="caption" tone="muted-80" className="mt-1 block">
            {events.length} evento{events.length === 1 ? "" : "s"}
          </Text>
          <div className="mt-4 space-y-3">
            {events.length === 0 ? (
              <EmptyState
                title="Sem eventos"
                description="Crie um evento para este dia."
                action={
                  <Button variant="pearl" onClick={() => setOpen(true)}>
                    Novo evento
                  </Button>
                }
              />
            ) : (
              events.map((event) => (
                <div key={event} className="rounded-ds-md border border-ds-hairline p-3">
                  <Text variant="body-strong">{event}</Text>
                  <Text variant="caption" tone="muted-80" className="mt-1 block">
                    09:00 · Sala mock
                  </Text>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Novo evento"
        footer={
          <Button
            variant="primary"
            onClick={() => {
              setOpen(false);
              setToast(true);
            }}
          >
            Salvar
          </Button>
        }
      >
        <div className="space-y-3">
          <TextField label="Título" placeholder="Sync de design" />
          <TextField label="Horário" placeholder="09:00" />
          <TextArea label="Notas" />
        </div>
      </Modal>
      <Toast open={toast} message="Evento criado (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function MailboxPage({
  folder,
  onNavigate,
}: {
  folder: MailFolder;
  onNavigate: Navigate;
}) {
  const folderMails = useMemo(
    () => MAILS.filter((item) => item.folder === folder),
    [folder],
  );
  const [selected, setSelected] = useState(folderMails[0]?.id ?? "");
  const [compose, setCompose] = useState(false);
  const [toast, setToast] = useState(false);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    if (!query.trim()) return folderMails;
    const q = query.toLowerCase();
    return folderMails.filter(
      (item) =>
        item.from.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.preview.toLowerCase().includes(q),
    );
  }, [folderMails, query]);

  const mail = visible.find((item) => item.id === selected) ?? visible[0];

  const folderTitle: Record<MailFolder, string> = {
    inbox: "Inbox",
    sent: "Enviados",
    drafts: "Rascunhos",
  };

  return (
    <div>
      <PageHeader
        title="Mailbox"
        description="Pastas, busca e leitura — testa Tabs, Search e Modal de compose."
        actions={
          <Button variant="primary" onClick={() => setCompose(true)}>
            Compose
          </Button>
        }
      />

      <Tabs
        className="mb-ds-lg"
        items={[
          { id: "inbox", label: "Inbox" },
          { id: "sent", label: "Enviados" },
          { id: "drafts", label: "Rascunhos" },
        ]}
        value={folder}
        onChange={(next) =>
          onNavigate(
            next === "inbox"
              ? "mailbox-inbox"
              : next === "sent"
                ? "mailbox-sent"
                : "mailbox-drafts",
          )
        }
      />

      <Alert
        tone="info"
        className="mb-ds-lg"
        title={`${folderTitle[folder]} · ${folderMails.filter((m) => m.unread).length} não lidas`}
      >
        Use o menu lateral (Mailbox → pastas) ou as abas para navegar entre níveis.
      </Alert>

      <SearchInput
        className="mb-ds-md"
        value={query}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
        placeholder={`Buscar em ${folderTitle[folder].toLowerCase()}`}
      />

      {visible.length === 0 ? (
        <EmptyState
          title="Caixa vazia"
          description="Nenhuma mensagem nesta pasta com o filtro atual."
        />
      ) : (
        <div className="grid min-h-[420px] overflow-hidden rounded-ds-lg border border-ds-hairline md:grid-cols-[300px_1fr]">
          <div className="border-r border-ds-hairline bg-ds-canvas">
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                className={`block w-full border-b border-ds-hairline px-4 py-3 text-left ${
                  mail?.id === item.id ? "bg-ds-primary/5" : "hover:bg-ds-surface-pearl"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Text variant="caption-strong">{item.from}</Text>
                  <Text variant="fine-print" tone="muted-48">
                    {item.time}
                  </Text>
                </div>
                <Text variant="body" className={item.unread ? "font-semibold" : undefined}>
                  {item.subject}
                </Text>
                <Text variant="caption" tone="muted-80" className="line-clamp-1">
                  {item.preview}
                </Text>
              </button>
            ))}
          </div>
          <div className="bg-ds-canvas p-6">
            {mail ? (
              <>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {mail.unread ? <Badge tone="primary">Não lida</Badge> : null}
                  <Badge tone="neutral">{folderTitle[mail.folder as MailFolder]}</Badge>
                </div>
                <Text variant="tagline">{mail.subject}</Text>
                <Text variant="caption" tone="muted-80" className="mt-1 block">
                  De: {mail.from} · {mail.time}
                </Text>
                <Text variant="body" className="mt-6">
                  {mail.preview} Conteúdo completo mock do e-mail para referência de leitura e
                  tipografia do DS.
                </Text>
                <div className="mt-6 flex gap-2">
                  <Button variant="pearl">Responder</Button>
                  <Button variant="dark-utility">Arquivar</Button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}

      <Modal
        open={compose}
        onClose={() => setCompose(false)}
        title="Nova mensagem"
        footer={
          <Button
            variant="primary"
            onClick={() => {
              setCompose(false);
              setToast(true);
            }}
          >
            Enviar
          </Button>
        }
      >
        <div className="space-y-3">
          <TextField label="Para" placeholder="time@innova.com" />
          <TextField label="Assunto" />
          <TextArea label="Mensagem" />
        </div>
      </Modal>
      <Toast open={toast} message="Mensagem enviada (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function ChatPage() {
  const [active, setActive] = useState(CHATS[0].id);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState(false);
  const [query, setQuery] = useState("");
  const thread = CHATS.find((item) => item.id === active) ?? CHATS[0];
  const filtered = CHATS.filter(
    (item) =>
      !query.trim() ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.lastMessage.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <PageHeader title="Chat" description="Threads, unread badges e composer." />
      <div className="grid min-h-[460px] overflow-hidden rounded-ds-lg border border-ds-hairline md:grid-cols-[280px_1fr]">
        <div className="border-r border-ds-hairline bg-ds-canvas">
          <div className="border-b border-ds-hairline p-3">
            <SearchInput
              value={query}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              placeholder="Buscar conversa"
            />
          </div>
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`flex w-full items-center gap-3 border-b border-ds-hairline px-4 py-3 text-left ${
                active === item.id ? "bg-ds-primary/5" : "hover:bg-ds-surface-pearl"
              }`}
            >
              <Avatar name={item.name} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <Text variant="body-strong">{item.name}</Text>
                  {item.unread > 0 ? <Badge tone="primary">{item.unread}</Badge> : null}
                </div>
                <Text variant="caption" tone="muted-80" className="truncate">
                  {item.lastMessage}
                </Text>
              </div>
            </button>
          ))}
        </div>
        <div className="flex flex-col bg-ds-canvas">
          <div className="flex items-center gap-3 border-b border-ds-hairline px-4 py-3">
            <Avatar name={thread.name} size="sm" />
            <div>
              <Text variant="body-strong">{thread.name}</Text>
              <Text variant="caption" tone="muted-80">
                Online · mock
              </Text>
            </div>
          </div>
          <div className="flex-1 space-y-3 p-4">
            <div className="max-w-[80%] rounded-ds-lg bg-ds-canvas-parchment px-3 py-2">
              <Text variant="body">{thread.lastMessage}</Text>
            </div>
            <div className="ml-auto max-w-[80%] rounded-ds-lg bg-ds-primary/10 px-3 py-2">
              <Text variant="body">Perfeito — seguimos com o mock.</Text>
            </div>
          </div>
          <form
            className="flex gap-2 border-t border-ds-hairline p-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!message.trim()) return;
              setMessage("");
              setToast(true);
            }}
          >
            <TextField
              className="flex-1"
              value={message}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
              placeholder="Escrever mensagem"
            />
            <Button type="submit" variant="primary">
              Enviar
            </Button>
          </form>
        </div>
      </div>
      <Toast open={toast} message="Mensagem enviada (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function TicketsPage({
  view,
  onNavigate,
}: {
  view: TicketsView;
  onNavigate: Navigate;
}) {
  const rows = useMemo(
    () =>
      TICKETS.filter((ticket) =>
        view === "queue" ? ticket.status !== "closed" : ticket.status === "closed",
      ),
    [view],
  );
  const [selected, setSelected] = useState(rows[0] ?? TICKETS[0]);
  const [tab, setTab] = useState("resumo");
  const [priority, setPriority] = useState<"all" | TicketItem["priority"]>("all");

  const visible = rows.filter((row) => priority === "all" || row.priority === priority);
  const active = visible.find((row) => row.id === selected.id) ?? visible[0];

  const columns: TableColumn<TicketItem>[] = [
    {
      key: "subject",
      header: "Assunto",
      primary: true,
      render: (row) => (
        <div>
          <Text variant="body-strong">{row.subject}</Text>
          <Text variant="caption" tone="muted-80" className="mt-0.5 block">
            {row.requester} · {row.updatedAt}
          </Text>
        </div>
      ),
    },
    {
      key: "channel",
      header: "Canal",
      render: (row) => <Badge tone="neutral">{row.channel}</Badge>,
    },
    {
      key: "priority",
      header: "Prioridade",
      render: (row) => (
        <Badge tone={row.priority === "high" ? "danger" : row.priority === "medium" ? "warning" : "neutral"}>
          {row.priority}
        </Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      align: "right",
      render: (row) => (
        <Badge tone={row.status === "closed" ? "success" : "primary"}>{row.status}</Badge>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Tickets"
        description="Fila e resolvidos com detalhe, abas e timeline."
      />

      <Tabs
        className="mb-ds-lg"
        items={[
          { id: "queue", label: "Fila" },
          { id: "resolved", label: "Resolvidos" },
        ]}
        value={view}
        onChange={(next) =>
          onNavigate(next === "queue" ? "tickets-queue" : "tickets-resolved")
        }
      />

      <div className="mb-ds-lg grid gap-ds-md sm:grid-cols-3">
        <StatCard label="Abertos" value={String(TICKETS.filter((t) => t.status === "open").length)} />
        <StatCard
          label="Pendentes"
          value={String(TICKETS.filter((t) => t.status === "pending").length)}
        />
        <StatCard
          label="Resolvidos"
          value={String(TICKETS.filter((t) => t.status === "closed").length)}
        />
      </div>

      <div className="mb-ds-md flex flex-wrap gap-2">
        {(["all", "high", "medium", "low"] as const).map((value) => (
          <Chip key={value} selected={priority === value} onClick={() => setPriority(value)}>
            {value === "all" ? "Todas prioridades" : value}
          </Chip>
        ))}
      </div>

      {visible.length === 0 || !active ? (
        <EmptyState title="Sem tickets" description="Nada nesta visão com o filtro atual." />
      ) : (
        <div className="grid gap-ds-lg lg:grid-cols-[1.15fr_0.85fr]">
          <Table
            columns={columns}
            rows={visible}
            rowKey={(row) => row.id}
            selectedKey={active.id}
            onRowClick={setSelected}
            footerLabel={false}
          />
          <div className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg">
            <Text variant="tagline">{active.subject}</Text>
            <Text variant="caption" tone="muted-80" className="mt-2 block">
              #{active.id} · {active.requester} · {active.channel} · {active.updatedAt}
            </Text>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge
                tone={
                  active.priority === "high"
                    ? "danger"
                    : active.priority === "medium"
                      ? "warning"
                      : "neutral"
                }
              >
                {active.priority}
              </Badge>
              <Badge tone={active.status === "closed" ? "success" : "primary"}>
                {active.status}
              </Badge>
            </div>

            <Tabs
              className="mt-5"
              items={[
                { id: "resumo", label: "Resumo" },
                { id: "atividade", label: "Atividade" },
              ]}
              value={tab}
              onChange={setTab}
            />
            <TabPanel when="resumo" active={tab} className="mt-4">
              <Text variant="body">
                Detalhe mock do ticket. Use para validar layout de suporte, badges e ações
                secundárias.
              </Text>
              <div className="mt-4 flex gap-2">
                <Button variant="primary">Responder</Button>
                <Button variant="pearl">Escalar</Button>
              </div>
            </TabPanel>
            <TabPanel when="atividade" active={tab} className="mt-4 space-y-3">
              {TICKET_COMMENTS.map((comment) => (
                <div key={comment.id} className="rounded-ds-md border border-ds-hairline p-3">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <Text variant="caption-strong">{comment.author}</Text>
                    <Text variant="fine-print" tone="muted-48">
                      {comment.time}
                    </Text>
                  </div>
                  <Text variant="body">{comment.body}</Text>
                </div>
              ))}
            </TabPanel>
          </div>
        </div>
      )}
    </div>
  );
}

export function FilesPage() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | string>("all");
  const kinds = Array.from(new Set(FILES.map((file) => file.kind)));
  const visible = FILES.filter((file) => {
    if (kind !== "all" && file.kind !== kind) return false;
    if (!query.trim()) return true;
    return file.name.toLowerCase().includes(query.toLowerCase());
  });

  if (FILES.length === 0) {
    return (
      <EmptyState
        title="Sem arquivos"
        description="Envie o primeiro arquivo para começar."
        action={<Button variant="primary">Upload</Button>}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title="Files"
        description="File manager com busca e filtro por tipo."
        actions={<Button variant="primary">Upload</Button>}
      />
      <div className="mb-ds-lg flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput
          className="flex-1"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
          placeholder="Buscar arquivo"
        />
        <div className="flex flex-wrap gap-2">
          <Chip selected={kind === "all"} onClick={() => setKind("all")}>
            Todos
          </Chip>
          {kinds.map((value) => (
            <Chip key={value} selected={kind === value} onClick={() => setKind(value)}>
              {value}
            </Chip>
          ))}
        </div>
      </div>
      {visible.length === 0 ? (
        <EmptyState title="Nenhum arquivo" description="Ajuste a busca ou o tipo." />
      ) : (
        <div className="grid gap-ds-lg sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((file) => (
            <article
              key={file.id}
              className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg"
            >
              <div className="mb-4 flex aspect-video items-center justify-center rounded-ds-md bg-ds-surface-pearl">
                <Text variant="caption-strong" tone="muted-80">
                  {file.kind}
                </Text>
              </div>
              <Text variant="body-strong">{file.name}</Text>
              <Text variant="caption" tone="muted-80">
                {file.size}
              </Text>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectsPage({
  view,
  onNavigate,
}: {
  view: ProjectsView;
  onNavigate: Navigate;
}) {
  const rows = useMemo(
    () =>
      PROJECTS.filter((project) =>
        view === "active" ? project.status !== "archived" : project.status === "archived",
      ),
    [view],
  );

  const columns: TableColumn<ProjectItem>[] = [
    {
      key: "name",
      header: "Projeto",
      primary: true,
      render: (row) => (
        <div>
          <Text variant="body-strong">{row.name}</Text>
          <Text variant="caption" tone="muted-80" className="mt-0.5 block">
            Prazo {row.due}
          </Text>
        </div>
      ),
    },
    {
      key: "owner",
      header: "Owner",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.owner} size="sm" />
          <Text variant="body">{row.owner}</Text>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <Badge
          tone={
            row.status === "active" ? "primary" : row.status === "paused" ? "warning" : "neutral"
          }
        >
          {row.status}
        </Badge>
      ),
    },
    {
      key: "progress",
      header: "Progresso",
      width: "12rem",
      render: (row) => (
        <div className="min-w-40">
          <ProgressBar value={row.progress} label={row.name} />
          <Text variant="fine-print" tone="muted-48" className="mt-1 block">
            {row.progress}%
          </Text>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Ativos e arquivo com progresso e status."
      />

      <Tabs
        className="mb-ds-lg"
        items={[
          { id: "active", label: "Ativos" },
          { id: "archive", label: "Arquivo" },
        ]}
        value={view}
        onChange={(next) =>
          onNavigate(next === "active" ? "projects-active" : "projects-archive")
        }
      />

      {rows.length === 0 ? (
        <EmptyState title="Sem projetos" description="Nada neste recorte." />
      ) : (
        <>
          <div className="mb-ds-xl grid gap-ds-lg md:grid-cols-3">
            {rows.map((project) => (
              <article
                key={project.id}
                className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <Text variant="tagline">{project.name}</Text>
                  <Badge
                    tone={
                      project.status === "active"
                        ? "primary"
                        : project.status === "paused"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
                <Text variant="caption" tone="muted-80" className="mt-1 block">
                  {project.owner} · até {project.due}
                </Text>
                <ProgressBar className="mt-4" value={project.progress} label={project.name} />
              </article>
            ))}
          </div>
          <Table columns={columns} rows={rows} rowKey={(row) => row.id} />
        </>
      )}
    </div>
  );
}
