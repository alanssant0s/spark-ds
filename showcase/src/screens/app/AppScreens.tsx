import { useMemo, useState, type ChangeEvent } from "react";
import {
  ArrowUpRight,
  CurrencyDollar,
  ListChecks,
  Ticket,
  UsersThree,
} from "@phosphor-icons/react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Chip,
  ConfirmDialog,
  DropdownMenu,
  EmptyState,
  FilterChip,
  IconButton,
  Modal,
  PageHeader,
  Pagination,
  ProgressBar,
  SearchInput,
  Select,
  StatCard,
  SurfaceHero,
  Switch,
  Table,
  TabPanel,
  Tabs,
  Text,
  TextArea,
  TextField,
  Toast,
  type BadgeTone,
  type TableColumn,
} from "@innova/design-system";
import {
  ACTIVITY,
  INVOICES,
  RECORD_STATUS_SORT,
  RECORDS,
  TEAM,
  type Invoice,
  type RecordItem,
  type TeamMember,
} from "../../data/mock";
import type { Navigate } from "../../navigation/types";

type Props = { onNavigate: Navigate };

const statusTone: Record<RecordItem["status"], BadgeTone> = {
  open: "warning",
  progress: "primary",
  done: "success",
};

const statusLabel: Record<RecordItem["status"], string> = {
  open: "Aberto",
  progress: "Em andamento",
  done: "Concluído",
};

const WEEK_BARS = [
  { label: "Seg", value: 42 },
  { label: "Ter", value: 58 },
  { label: "Qua", value: 51 },
  { label: "Qui", value: 74 },
  { label: "Sex", value: 67 },
  { label: "Sáb", value: 38 },
  { label: "Dom", value: 29 },
];

export function DashboardPage({ onNavigate }: Props) {
  return (
    <div className="space-y-6">
      <SurfaceHero
        live
        eyebrow="Operação · Pulse"
        title="Bom dia, Ana"
        description="Resumo ao vivo — densidade dashboard com tokens vivos, ícones e sparklines."
        actions={
          <>
            <Button variant="pearl" onClick={() => onNavigate("analytics")}>
              Analytics
            </Button>
            <Button variant="pearl" onClick={() => onNavigate("ops")}>
              Ops
            </Button>
            <Button variant="primary" onClick={() => onNavigate("record-form")}>
              Novo registro
              <ArrowUpRight size={16} className="ml-1 inline" aria-hidden />
            </Button>
          </>
        }
      />

      <div className="ds-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Registros ativos"
          value="128"
          delta="+12% vs semana"
          deltaTone="up"
          icon={<ListChecks size={18} weight="bold" aria-hidden />}
          sparkline={[48, 52, 49, 61, 70, 68, 80, 92]}
        />
        <StatCard
          label="Tickets abertos"
          value="14"
          delta="-3.5% vs semana"
          deltaTone="down"
          icon={<Ticket size={18} weight="bold" aria-hidden />}
          sparkline={[22, 20, 24, 19, 17, 16, 15, 14]}
        />
        <StatCard
          label="Equipe online"
          value="9"
          delta="Estável · 9/12 seats"
          deltaTone="neutral"
          icon={<UsersThree size={18} weight="bold" aria-hidden />}
          sparkline={[8, 9, 9, 8, 10, 9, 9, 9]}
          footer={<ProgressBar value={75} label="Seats" />}
        />
        <StatCard
          label="MRR mock"
          value="R$ 8,4k"
          delta="+4,2% MoM"
          deltaTone="up"
          icon={<CurrencyDollar size={18} weight="bold" aria-hidden />}
          sparkline={[5.2, 5.8, 6.1, 6.4, 7.0, 7.4, 7.9, 8.4]}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
        <section className="ds-panel rounded-ds-lg p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <Text variant="tagline">Throughput semanal</Text>
              <Text variant="caption" tone="muted-80" className="mt-1 block">
                Registros processados · barras CSS (sem lib de charts)
              </Text>
            </div>
            <Badge tone="primary">7 dias</Badge>
          </div>
          <div className="flex h-44 items-end gap-2">
            {WEEK_BARS.map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-36 w-full items-end rounded-ds-md bg-ds-canvas-parchment/80 px-1">
                  <div
                    className="ds-bar w-full rounded-ds-sm bg-gradient-to-t from-ds-primary to-ds-primary-focus"
                    style={{ height: `${bar.value}%` }}
                    title={`${bar.label}: ${bar.value}`}
                  />
                </div>
                <Text variant="fine-print" tone="muted-48">
                  {bar.label}
                </Text>
              </div>
            ))}
          </div>
        </section>

        <section className="ds-panel rounded-ds-lg p-5 md:p-6">
          <Text variant="tagline" className="mb-4 block">
            Atividade
          </Text>
          <ul className="space-y-3">
            {ACTIVITY.map((item, index) => (
              <li
                key={item}
                className="flex cursor-default items-start gap-3 rounded-ds-md border border-transparent px-2 py-2 transition-colors hover:border-ds-hairline hover:bg-ds-surface-pearl"
              >
                <Avatar name={["Ana Silva", "João Lima", "Sistema", "Pedro Alves"][index] ?? "Pulse"} size="sm" />
                <div>
                  <Text variant="body">{item}</Text>
                  <Text variant="fine-print" tone="muted-48" className="mt-1 block">
                    há {index + 1}h
                  </Text>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="ds-panel rounded-ds-lg p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <Text variant="tagline">Recentes</Text>
          <Button variant="pearl" className="cursor-pointer" onClick={() => onNavigate("records")}>
            Ver todos
          </Button>
        </div>
        <Table
          appearance="flush"
          footerLabel={false}
          columns={recordColumns({
            onView: () => onNavigate("record-detail"),
            onEdit: () => onNavigate("record-form"),
          })}
          rows={RECORDS.slice(0, 5)}
          rowKey={(row) => row.id}
          onRowClick={() => onNavigate("record-detail")}
        />
      </section>
    </div>
  );
}

type RecordRowHandlers = {
  onView: (row: RecordItem) => void;
  onEdit: (row: RecordItem) => void;
};

type RecordTimelineItem = {
  id: string;
  author: string;
  body: string;
  time: string;
};

function recordTimeline(record: RecordItem): RecordTimelineItem[] {
  return [
    {
      id: `${record.id}-1`,
      author: record.owner,
      body: `Atualizou o status para “${statusLabel[record.status]}”.`,
      time: record.updatedAt,
    },
    {
      id: `${record.id}-2`,
      author: "Ana Silva",
      body: `Vinculou o município ${record.municipality} ao registro.`,
      time: "2 dias",
    },
    {
      id: `${record.id}-3`,
      author: "Sistema",
      body: `Registro ${record.id.toUpperCase()} criado no workspace.`,
      time: "1 sem",
    },
  ];
}

function RecordFact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-ds-md border border-ds-hairline bg-ds-surface-pearl/50 px-3.5 py-3">
      <Text
        variant="fine-print"
        tone="muted-48"
        className="mb-1.5 block tracking-[0.1em] uppercase"
      >
        {label}
      </Text>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function RecordViewBody({ record }: { record: RecordItem }) {
  const timeline = recordTimeline(record);

  return (
    <div className="space-y-5">
      <p className="font-ds-text text-[15px] leading-relaxed text-ds-ink-muted-80">
        Operação em {record.municipality}. Responsável atual{" "}
        <span className="font-medium text-ds-ink">{record.owner}</span>. Use o
        histórico abaixo para auditar as últimas mudanças neste registro.
      </p>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <RecordFact label="Município">
          <Text variant="caption-strong">{record.municipality}</Text>
        </RecordFact>
        <RecordFact label="Responsável">
          <div className="flex items-center gap-2">
            <Avatar name={record.owner} size="sm" />
            <Text variant="caption-strong">{record.owner}</Text>
          </div>
        </RecordFact>
        <RecordFact label="Atualizado">
          <Text variant="caption-strong">{record.updatedAt}</Text>
        </RecordFact>
        <RecordFact label="Identificador">
          <Text variant="caption-strong" className="font-mono tracking-tight">
            {record.id.toUpperCase()}
          </Text>
        </RecordFact>
      </div>

      <div>
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <Text
            variant="fine-print"
            tone="muted-48"
            className="tracking-[0.1em] uppercase"
          >
            Histórico recente
          </Text>
          <Text variant="fine-print" tone="muted-48">
            {timeline.length} eventos
          </Text>
        </div>
        <ul className="divide-y divide-ds-hairline overflow-hidden rounded-ds-md border border-ds-hairline">
          {timeline.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 bg-ds-canvas px-3.5 py-3"
            >
              <Avatar name={item.author} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <Text variant="caption-strong">{item.author}</Text>
                  <Text variant="fine-print" tone="muted-48">
                    {item.time}
                  </Text>
                </div>
                <Text variant="caption" tone="muted-80" className="mt-0.5 block">
                  {item.body}
                </Text>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function recordColumns(handlers: RecordRowHandlers): TableColumn<RecordItem>[] {
  return [
    {
      key: "title",
      header: "Registro",
      primary: true,
      width: "28%",
      sortable: true,
      sortValue: (row) => row.title,
      render: (row) => (
        <button
          type="button"
          className="text-left"
          onClick={(event) => {
            event.stopPropagation();
            handlers.onView(row);
          }}
        >
          <Text variant="caption-strong" className="block">
            {row.title}
          </Text>
          <Text variant="fine-print" tone="muted-48" className="mt-0.5 block">
            {row.municipality} · {row.id}
          </Text>
        </button>
      ),
    },
    {
      key: "owner",
      header: "Responsável",
      width: "22%",
      sortable: true,
      sortValue: (row) => row.owner,
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.owner} size="sm" />
          <Text variant="caption">{row.owner}</Text>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      width: "16%",
      sortable: true,
      sortValue: (row) => RECORD_STATUS_SORT[row.status],
      render: (row) => (
        <Badge size="dense" tone={statusTone[row.status]}>
          {statusLabel[row.status]}
        </Badge>
      ),
    },
    {
      key: "updated",
      header: "Atualizado",
      width: "14%",
      sortable: true,
      sortValue: (row) => row.updatedSort,
      render: (row) => (
        <Text variant="fine-print" tone="muted-48">
          {row.updatedAt}
        </Text>
      ),
    },
    {
      key: "actions",
      header: "Ações",
      align: "center",
      width: "7.5rem",
      sticky: "right",
      render: (row) => (
        <div
          className="flex items-center justify-center gap-0"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <IconButton label="Ver" onClick={() => handlers.onView(row)}>
            <EyeGlyph />
          </IconButton>
          <IconButton label="Editar" onClick={() => handlers.onEdit(row)}>
            <PencilGlyph />
          </IconButton>
          <DropdownMenu
            align="right"
            trigger={
              <IconButton label={`Mais ações · ${row.title}`}>
                <MoreGlyph />
              </IconButton>
            }
            items={[
              {
                id: "open",
                label: "Abrir detalhe",
                onSelect: () => handlers.onView(row),
              },
              {
                id: "edit",
                label: "Editar",
                onSelect: () => handlers.onEdit(row),
              },
            ]}
          />
        </div>
      ),
    },
  ];
}

function EyeGlyph() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} fill="none" aria-hidden>
      <path
        d="M1.5 8s2.5-4 6.5-4 6.5 4 6.5 4-2.5 4-6.5 4-6.5-4-6.5-4Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="8" cy="8" r="1.6" fill="currentColor" />
    </svg>
  );
}

function PencilGlyph() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} fill="none" aria-hidden>
      <path
        d="M11.2 2.5 13.5 4.8 5.8 12.5H3.5v-2.3L11.2 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MoreGlyph() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor" aria-hidden>
      <circle cx="3.5" cy="8" r="1.2" />
      <circle cx="8" cy="8" r="1.2" />
      <circle cx="12.5" cy="8" r="1.2" />
    </svg>
  );
}

type RecordModalMode = "view" | "edit" | "create" | null;

export function RecordsListPage({ onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | RecordItem["status"]>("all");
  const [page, setPage] = useState(1);
  const [modalMode, setModalMode] = useState<RecordModalMode>(null);
  const [activeRecord, setActiveRecord] = useState<RecordItem | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formStatus, setFormStatus] = useState<RecordItem["status"]>("open");
  const [formError, setFormError] = useState("");
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const pageSize = 8;

  const counts = useMemo(() => {
    return {
      all: RECORDS.length,
      open: RECORDS.filter((item) => item.status === "open").length,
      progress: RECORDS.filter((item) => item.status === "progress").length,
      done: RECORDS.filter((item) => item.status === "done").length,
    };
  }, []);

  const filtered = useMemo(() => {
    return RECORDS.filter((item) => {
      const byStatus = status === "all" || item.status === status;
      const byQuery =
        !query ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.municipality.toLowerCase().includes(query.toLowerCase()) ||
        item.owner.toLowerCase().includes(query.toLowerCase());
      return byStatus && byQuery;
    });
  }, [query, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const rows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const closeModal = () => {
    setModalMode(null);
    setActiveRecord(null);
    setFormTitle("");
    setFormStatus("open");
    setFormError("");
  };

  const openView = (row: RecordItem) => {
    setActiveRecord(row);
    setModalMode("view");
  };

  const openEdit = (row: RecordItem) => {
    setActiveRecord(row);
    setFormTitle(row.title);
    setFormStatus(row.status);
    setFormError("");
    setModalMode("edit");
  };

  const openCreate = () => {
    setActiveRecord(null);
    setFormTitle("");
    setFormStatus("open");
    setFormError("");
    setModalMode("create");
  };

  const saveForm = () => {
    if (!formTitle.trim()) {
      setFormError("Informe um título.");
      return;
    }
    setToastMessage(
      modalMode === "create" ? "Registro criado (mock)." : "Registro atualizado (mock).",
    );
    setToast(true);
    closeModal();
  };

  const rowHandlers: RecordRowHandlers = {
    onView: openView,
    onEdit: openEdit,
  };

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        density="band"
        title="Registros"
        description="Lista operacional densa · padrão Legis / apoiadores"
        actions={
          <>
            <Button size="sm" variant="primary" onClick={openCreate}>
              Novo
            </Button>
            <DropdownMenu
              align="right"
              trigger={
                <Button size="sm" variant="pearl" aria-label="Mais ações">
                  ⋯
                </Button>
              }
              items={[
                { id: "import", label: "Importar", onSelect: () => undefined },
                { id: "export", label: "Exportar CSV", onSelect: () => undefined },
              ]}
            />
          </>
        }
      />

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {(
          [
            { id: "all" as const, label: "Todos", value: String(counts.all) },
            { id: "open" as const, label: "Abertos", value: String(counts.open) },
            {
              id: "progress" as const,
              label: "Em andamento",
              value: String(counts.progress),
            },
            { id: "done" as const, label: "Concluídos", value: String(counts.done) },
          ] as const
        ).map((card) => (
          <StatCard
            key={card.id}
            density="compact"
            label={card.label}
            value={card.value}
            selected={status === card.id}
            onClick={() => {
              setStatus(card.id);
              setPage(1);
            }}
          />
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="w-full max-w-md">
            <SearchInput
              value={query}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Buscar por título, município ou responsável"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["open", "progress", "done"] as const).map((value) => (
              <Chip
                key={value}
                size="dense"
                selected={status === value}
                onClick={() => {
                  setStatus(value);
                  setPage(1);
                }}
              >
                {statusLabel[value]}
              </Chip>
            ))}
          </div>
        </div>

        {status !== "all" || query ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {status !== "all" ? (
              <FilterChip
                label={statusLabel[status]}
                onRemove={() => {
                  setStatus("all");
                  setPage(1);
                }}
              />
            ) : null}
            {query ? (
              <FilterChip
                label={`Busca: ${query}`}
                onRemove={() => {
                  setQuery("");
                  setPage(1);
                }}
              />
            ) : null}
            <button
              type="button"
              className="font-ds-text text-[11px] text-ds-ink-muted-48 underline-offset-2 hover:text-ds-ink hover:underline"
              onClick={() => {
                setStatus("all");
                setQuery("");
                setPage(1);
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : null}
      </div>

      <Table
        density="dense"
        defaultSort={{ key: "updated", direction: "asc" }}
        columns={recordColumns(rowHandlers)}
        rows={rows}
        rowKey={(row) => row.id}
        onRowClick={openView}
        empty={
          <EmptyState
            title="Nenhum registro"
            description="Ajuste os filtros ou crie um novo registro."
            action={
              <Button size="sm" variant="primary" onClick={openCreate}>
                Criar registro
              </Button>
            }
          />
        }
      />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      <Modal
        open={modalMode === "view" && Boolean(activeRecord)}
        onClose={closeModal}
        size="lg"
        title={activeRecord?.title ?? "Registro"}
        description={
          activeRecord
            ? `${activeRecord.municipality} · atualizado ${activeRecord.updatedAt.toLowerCase()}`
            : undefined
        }
        meta={
          activeRecord ? (
            <>
              <Badge size="dense" tone={statusTone[activeRecord.status]}>
                {statusLabel[activeRecord.status]}
              </Badge>
              <Badge size="dense" tone="neutral">
                {activeRecord.id.toUpperCase()}
              </Badge>
              <Badge size="dense" tone="neutral">
                {activeRecord.municipality}
              </Badge>
            </>
          ) : null
        }
        footer={
          <>
            <Button size="sm" variant="pearl" onClick={closeModal}>
              Fechar
            </Button>
            <Button
              size="sm"
              variant="pearl"
              onClick={() => {
                closeModal();
                onNavigate("record-detail");
              }}
            >
              Abrir página
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                if (activeRecord) openEdit(activeRecord);
              }}
            >
              Editar
            </Button>
          </>
        }
      >
        {activeRecord ? <RecordViewBody record={activeRecord} /> : null}
      </Modal>

      <Modal
        open={modalMode === "create" || modalMode === "edit"}
        onClose={closeModal}
        size="md"
        title={modalMode === "create" ? "Novo registro" : "Editar registro"}
        description={
          modalMode === "edit" && activeRecord
            ? `${activeRecord.municipality} · ${activeRecord.id}`
            : "Formulário mock com validação no cliente"
        }
        footer={
          <>
            <Button size="sm" variant="pearl" onClick={closeModal}>
              Cancelar
            </Button>
            <Button size="sm" variant="primary" onClick={saveForm}>
              Salvar
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {formError ? <Alert tone="error">{formError}</Alert> : null}
          <TextField
            label="Título"
            value={formTitle}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setFormTitle(e.target.value)}
            required
          />
          <Select
            label="Status"
            options={[
              { value: "open", label: "Aberto" },
              { value: "progress", label: "Em andamento" },
              { value: "done", label: "Concluído" },
            ]}
            value={formStatus}
            onValueChange={(value) => setFormStatus(value as RecordItem["status"])}
          />
          <TextArea label="Descrição" placeholder="Detalhes do registro" />
        </div>
      </Modal>

      <Toast
        open={toast}
        message={toastMessage}
        tone="success"
        onClose={() => setToast(false)}
      />
    </div>
  );
}

export function RecordDetailPage({ onNavigate }: Props) {
  const [tab, setTab] = useState("dados");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const record = RECORDS[0];

  return (
    <div>
      <PageHeader
        title={record.title}
        description={`${record.municipality} · ${record.owner}`}
        actions={
          <>
            <Button variant="pearl" onClick={() => onNavigate("record-form")}>
              Editar
            </Button>
            <Button variant="dark-utility" onClick={() => setConfirmOpen(true)}>
              Arquivar
            </Button>
          </>
        }
      />
      <Badge tone={statusTone[record.status]} className="mb-4">
        {statusLabel[record.status]}
      </Badge>
      <Tabs
        items={[
          { id: "dados", label: "Dados" },
          { id: "historico", label: "Histórico" },
        ]}
        value={tab}
        onChange={setTab}
      />
      <TabPanel when="dados" active={tab} className="mt-6 space-y-3">
        <Text variant="body">Município: {record.municipality}</Text>
        <Text variant="body">Responsável: {record.owner}</Text>
        <Text variant="body">Atualizado: {record.updatedAt}</Text>
      </TabPanel>
      <TabPanel when="historico" active={tab} className="mt-6 space-y-3">
        {ACTIVITY.slice(0, 3).map((item) => (
          <Text key={item} variant="body" tone="muted-80">
            {item}
          </Text>
        ))}
      </TabPanel>
      <ConfirmDialog
        open={confirmOpen}
        title="Arquivar registro?"
        description="Ação mock — o registro permanece na lista do showcase."
        confirmLabel="Arquivar"
        tone="danger"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          setToast(true);
        }}
      />
      <Toast open={toast} message="Registro arquivado (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function RecordFormPage({ onNavigate }: Props) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState(false);

  return (
    <div className="max-w-xl">
      <PageHeader
        title="Novo registro"
        description="Formulário mock com validação no cliente."
      />
      <form
        className="space-y-4 rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg"
        onSubmit={(event) => {
          event.preventDefault();
          if (!title.trim()) {
            setError("Informe um título.");
            return;
          }
          setError("");
          setToast(true);
          window.setTimeout(() => onNavigate("records"), 700);
        }}
      >
        {error ? <Alert tone="error">{error}</Alert> : null}
        <TextField label="Título" value={title} onChange={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} required />
        <Select
          label="Status"
          options={[
            { value: "open", label: "Aberto" },
            { value: "progress", label: "Em andamento" },
            { value: "done", label: "Concluído" },
          ]}
          defaultValue="open"
        />
        <TextArea label="Descrição" placeholder="Detalhes do registro" />
        <div className="flex gap-2">
          <Button type="submit" variant="primary">
            Salvar
          </Button>
          <Button type="button" variant="pearl" onClick={() => onNavigate("records")}>
            Cancelar
          </Button>
        </div>
      </form>
      <Toast open={toast} message="Registro salvo (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function NotificationsPage() {
  const [items, setItems] = useState([
    { id: "n1", text: "Novo convite de equipe", read: false },
    { id: "n2", text: "Fatura INV-2042 disponível", read: false },
    { id: "n3", text: "Release DS Apple publicado", read: true },
  ]);

  return (
    <div>
      <PageHeader
        title="Notificações"
        description="Marque como lido — estado local mock."
        actions={
          <Button
            variant="pearl"
            onClick={() => setItems((prev) => prev.map((item) => ({ ...item, read: true })))}
          >
            Marcar todas
          </Button>
        }
      />
      <div className="space-y-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="flex w-full items-center justify-between rounded-ds-lg border border-ds-hairline bg-ds-canvas px-4 py-3 text-left"
            onClick={() =>
              setItems((prev) =>
                prev.map((row) => (row.id === item.id ? { ...row, read: true } : row)),
              )
            }
          >
            <Text variant="body">{item.text}</Text>
            <Badge tone={item.read ? "neutral" : "primary"}>
              {item.read ? "Lida" : "Nova"}
            </Badge>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProfilePage({ onNavigate }: Props) {
  return (
    <div className="max-w-2xl">
      <PageHeader title="Perfil" description="Dados mock do usuário autenticado." />
      <div className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg">
        <div className="mb-6 flex items-center gap-4">
          <Avatar name="Ana Silva" size="lg" />
          <div>
            <Text variant="tagline">Ana Silva</Text>
            <Text variant="body" tone="muted-80">
              ana@innova.com · Admin
            </Text>
          </div>
        </div>
        <div className="space-y-2">
          <Text variant="body">Workspace: Innova Pulse</Text>
          <Text variant="body">Timezone: America/Fortaleza</Text>
          <Text variant="body">Idioma: PT-BR</Text>
        </div>
        <Button className="mt-6" variant="secondary" onClick={() => onNavigate("settings")}>
          Abrir configurações
        </Button>
      </div>
    </div>
  );
}

export function SettingsPage() {
  const [tab, setTab] = useState("conta");
  const [twoFactor, setTwoFactor] = useState(true);
  const [toast, setToast] = useState(false);

  return (
    <div>
      <PageHeader title="Configurações" description="Conta, segurança e preferências (mock)." />
      <Tabs
        items={[
          { id: "conta", label: "Conta" },
          { id: "seguranca", label: "Segurança" },
          { id: "preferencias", label: "Preferências" },
          { id: "aparencia", label: "Aparência" },
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="mt-6 max-w-xl rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg">
        <TabPanel when="conta" active={tab} className="space-y-4">
          <TextField label="Nome" defaultValue="Ana Silva" />
          <TextField label="E-mail" defaultValue="ana@innova.com" />
          <Button variant="primary" onClick={() => setToast(true)}>
            Salvar
          </Button>
        </TabPanel>
        <TabPanel when="seguranca" active={tab} className="space-y-4">
          <Switch checked={twoFactor} onCheckedChange={setTwoFactor} label="Autenticação em duas etapas" />
          <Button variant="pearl" onClick={() => setToast(true)}>
            Trocar senha
          </Button>
        </TabPanel>
        <TabPanel when="preferencias" active={tab} className="space-y-4">
          <Select
            label="Idioma"
            options={[
              { value: "pt", label: "Português" },
              { value: "en", label: "English" },
            ]}
            defaultValue="pt"
          />
          <Select
            label="Fuso"
            options={[{ value: "fortaleza", label: "America/Fortaleza" }]}
            defaultValue="fortaleza"
          />
        </TabPanel>
        <TabPanel when="aparencia" active={tab}>
          <Alert tone="info">O showcase usa apenas o tema Apple claro do DESIGN.md.</Alert>
        </TabPanel>
      </div>
      <Toast open={toast} message="Preferências salvas (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function TeamPage() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const columns: TableColumn<TeamMember>[] = [
    {
      key: "name",
      header: "Membro",
      primary: true,
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <Text variant="body-strong">{row.name}</Text>
            <Text variant="caption" tone="muted-80">
              {row.email}
            </Text>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Papel",
      align: "right",
      sortable: true,
      sortValue: (row) => row.role,
      render: (row) => <Badge>{row.role}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Equipe"
        description="Membros do workspace Pulse."
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            Convidar
          </Button>
        }
      />
      <Table columns={columns} rows={TEAM} rowKey={(row) => row.id} />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Convidar pessoa"
        footer={
          <>
            <Button variant="pearl" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setOpen(false);
                setToast(true);
              }}
            >
              Enviar convite
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <TextField label="E-mail" type="email" placeholder="pessoa@org.gov.br" />
          <Select
            label="Papel"
            options={[
              { value: "admin", label: "Admin" },
              { value: "editor", label: "Editor" },
              { value: "viewer", label: "Viewer" },
            ]}
            defaultValue="editor"
          />
        </div>
      </Modal>
      <Toast open={toast} message="Convite enviado (mock)." tone="success" onClose={() => setToast(false)} />
    </div>
  );
}

export function BillingPage() {
  const invoiceStatusSort = { paid: 0, pending: 1, overdue: 2 } as const;
  const columns: TableColumn<Invoice>[] = [
    {
      key: "number",
      header: "Fatura",
      primary: true,
      sortable: true,
      sortValue: (row) => row.number,
      render: (row) => <Text variant="body-strong">{row.number}</Text>,
    },
    {
      key: "date",
      header: "Data",
      sortable: true,
      sortValue: (row) => row.dateSort,
      render: (row) => (
        <Text variant="body" tone="muted-80">
          {row.date}
        </Text>
      ),
    },
    {
      key: "amount",
      header: "Valor",
      align: "right",
      sortable: true,
      sortValue: (row) => row.amountValue,
      render: (row) => <Text variant="body-strong">{row.amount}</Text>,
    },
    {
      key: "status",
      header: "Status",
      align: "right",
      sortable: true,
      sortValue: (row) => invoiceStatusSort[row.status],
      render: (row) => (
        <Badge
          tone={
            row.status === "paid" ? "success" : row.status === "pending" ? "warning" : "danger"
          }
        >
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Billing" description="Plano e faturas mock do workspace." />
      <div className="mb-ds-xl grid gap-ds-lg md:grid-cols-2">
        <div className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-ds-lg">
          <Text variant="caption" tone="muted-80">
            Plano atual
          </Text>
          <Text variant="display-md" className="mt-2">
            Pro
          </Text>
          <Text variant="body" className="mt-2">
            R$ 1.290/mês · renovação em 01/04/2026
          </Text>
          <ProgressBar className="mt-4" value={64} label="Uso do plano" />
          <Text variant="caption" tone="muted-80" className="mt-2 block">
            64% das seats usadas
          </Text>
        </div>
        <Alert tone="info" title="Mock only">
          Nenhuma cobrança real. Use esta tela como referência visual de billing.
        </Alert>
      </div>
      <Text variant="tagline" className="mb-4 block">
        Faturas
      </Text>
      <Table columns={columns} rows={INVOICES} rowKey={(row) => row.id} />
    </div>
  );
}
