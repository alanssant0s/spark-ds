import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import {
  Badge,
  Button,
  Chip,
  DropdownMenu,
  EmptyState,
  IconButton,
  Modal,
  PageHeader,
  ProgressBar,
  SearchInput,
  StatCard,
  Table,
  Text,
  TextField,
  Toast,
  type DropdownItem,
  type TableColumn,
} from "@innova/design-system";
import {
  FILES,
  FILES_STORAGE,
  type FileItem,
  type FileKind,
} from "../../data/mock";

type FilesViewMode = "grid" | "list";
type KindFilter = "all" | FileKind;

const KIND_LABEL: Record<FileKind, string> = {
  folder: "Pasta",
  pdf: "PDF",
  image: "Imagem",
  doc: "Documento",
  sheet: "Planilha",
  video: "Vídeo",
};

const KIND_FILTERS: { id: KindFilter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "folder", label: "Pastas" },
  { id: "pdf", label: "PDF" },
  { id: "image", label: "Imagens" },
  { id: "doc", label: "Docs" },
  { id: "sheet", label: "Planilhas" },
  { id: "video", label: "Vídeos" },
];

function KindGlyph({ kind }: { kind: FileKind }) {
  const common = "size-6";
  if (kind === "folder") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
        <path
          d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4.2l1.6 2H18.5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "image") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
        <rect
          x="3.75"
          y="4.75"
          width="16.5"
          height="14.5"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="9" cy="10" r="1.5" fill="currentColor" />
        <path
          d="m7 16.5 3.2-3.2a1 1 0 0 1 1.3 0L15 16.5l1.2-1.2a1 1 0 0 1 1.3 0L19 17"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "pdf") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
        <path
          d="M7 3.75h7.5L19.25 8.5V20.25A1 1 0 0 1 18.25 21.25H7A1 1 0 0 1 6 20.25V4.75A1 1 0 0 1 7 3.75Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M14.5 3.75V8.5h4.75" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9 13h6M9 16.5h4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === "video") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
        <rect
          x="3.75"
          y="6.75"
          width="12.5"
          height="10.5"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="m16.25 10.5 4-2.25v7.5l-4-2.25"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "sheet") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
        <rect
          x="4.75"
          y="3.75"
          width="14.5"
          height="16.5"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M4.75 9.5h14.5M4.75 14.5h14.5M10 3.75v16.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={common}>
      <path
        d="M7 3.75h7.5L19.25 8.5V20.25A1 1 0 0 1 18.25 21.25H7A1 1 0 0 1 6 20.25V4.75A1 1 0 0 1 7 3.75Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14.5 3.75V8.5h4.75" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function kindTileClass(kind: FileKind): string {
  switch (kind) {
    case "folder":
      return "bg-[color-mix(in_srgb,var(--color-ds-primary)_14%,transparent)] text-ds-primary";
    case "pdf":
      return "bg-[color-mix(in_srgb,#C41E3A_12%,transparent)] text-[#C41E3A]";
    case "image":
      return "bg-[color-mix(in_srgb,#0A84FF_12%,transparent)] text-[#0A84FF]";
    case "sheet":
      return "bg-[color-mix(in_srgb,#1B7F4A_12%,transparent)] text-[#1B7F4A]";
    case "video":
      return "bg-[color-mix(in_srgb,#6E56CF_12%,transparent)] text-[#6E56CF]";
    default:
      return "bg-ds-surface-pearl text-ds-ink-muted-80";
  }
}

function FileKindTile({
  kind,
  large = false,
}: {
  kind: FileKind;
  large?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-ds-md ${kindTileClass(kind)} ${
        large ? "aspect-[4/3] w-full" : "size-10 shrink-0"
      }`}
      aria-hidden
    >
      <KindGlyph kind={kind} />
    </span>
  );
}

function GridIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ListIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M8 7h12M8 12h12M8 17h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="5" cy="7" r="1.1" fill="currentColor" />
      <circle cx="5" cy="12" r="1.1" fill="currentColor" />
      <circle cx="5" cy="17" r="1.1" fill="currentColor" />
    </svg>
  );
}

function DotsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <circle cx="12" cy="6" r="1.4" fill="currentColor" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      <circle cx="12" cy="18" r="1.4" fill="currentColor" />
    </svg>
  );
}

function fileActions(
  file: FileItem,
  onOpen: (file: FileItem) => void,
  onToast: (message: string) => void,
): DropdownItem[] {
  const items: DropdownItem[] = [
    {
      id: "open",
      label: file.kind === "folder" ? "Abrir pasta" : "Abrir",
      onSelect: () => onOpen(file),
    },
  ];
  if (file.kind !== "folder") {
    items.push({
      id: "download",
      label: "Baixar",
      onSelect: () => onToast(`Download de ${file.name}`),
    });
  }
  items.push(
    {
      id: "share",
      label: "Compartilhar",
      onSelect: () => onToast(`Link de ${file.name} copiado`),
    },
    {
      id: "rename",
      label: "Renomear",
      onSelect: () => onToast(`Renomear ${file.name}`),
    },
    {
      id: "delete",
      label: "Excluir",
      danger: true,
      onSelect: () => onToast(`${file.name} movido para a lixeira`),
    },
  );
  return items;
}

function FilesPath({
  folder,
  onGoRoot,
}: {
  folder: FileItem | null;
  onGoRoot: () => void;
}) {
  return (
    <nav aria-label="Caminho" className="mb-ds-md flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={onGoRoot}
        className="cursor-pointer rounded-ds-sm px-1.5 py-0.5 font-ds-text text-ds-caption text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink"
      >
        Meus arquivos
      </button>
      {folder ? (
        <>
          <Text variant="fine-print" tone="muted-48" aria-hidden>
            /
          </Text>
          <Text variant="caption-strong" className="px-1.5">
            {folder.name}
          </Text>
        </>
      ) : null}
    </nav>
  );
}

function FileCard({
  file,
  onOpen,
  onToast,
}: {
  file: FileItem;
  onOpen: (file: FileItem) => void;
  onToast: (message: string) => void;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas transition-colors hover:border-ds-primary/35">
      <button
        type="button"
        onClick={() => onOpen(file)}
        className="cursor-pointer p-3 text-left"
      >
        <FileKindTile kind={file.kind} large />
        <div className="mt-3 min-w-0">
          <Text variant="body-strong" className="line-clamp-1">
            {file.name}
          </Text>
          <Text variant="caption" tone="muted-80" className="mt-0.5 block">
            {file.kind === "folder"
              ? `${file.itemCount ?? 0} itens`
              : `${file.size} · ${file.updatedAt}`}
          </Text>
        </div>
      </button>
      <div className="absolute right-2 top-2 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-within:opacity-100">
        <DropdownMenu
          align="right"
          items={fileActions(file, onOpen, onToast)}
          trigger={
            <IconButton label={`Ações de ${file.name}`} size="sm">
              <DotsIcon className="size-4" />
            </IconButton>
          }
        />
      </div>
      {file.shared ? (
        <div className="absolute left-3 top-3">
          <Badge tone="neutral">Compartilhado</Badge>
        </div>
      ) : null}
    </article>
  );
}

function UploadModal({
  open,
  onClose,
  onUpload,
}: {
  open: boolean;
  onClose: () => void;
  onUpload: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Enviar arquivos"
      footer={
        <>
          <Button variant="pearl" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={onUpload}>
            Enviar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <button
          type="button"
          className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-ds-lg border border-dashed border-ds-hairline bg-ds-surface-pearl/60 px-4 py-10 text-center transition-colors hover:border-ds-primary/40 hover:bg-ds-primary/5"
        >
          <Text variant="body-strong">Arraste arquivos aqui</Text>
          <Text variant="caption" tone="muted-80">
            ou clique para selecionar · PDF, imagem, doc até 25 MB
          </Text>
        </button>
        <TextField label="Nome (opcional)" placeholder="Ex.: Relatório mensal" />
      </div>
    </Modal>
  );
}

function FilesToolbar({
  query,
  onQueryChange,
  kind,
  onKindChange,
  view,
  onViewChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  kind: KindFilter;
  onKindChange: (value: KindFilter) => void;
  view: FilesViewMode;
  onViewChange: (value: FilesViewMode) => void;
}) {
  return (
    <div className="mb-ds-lg space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchInput
          className="flex-1"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onQueryChange(e.target.value)
          }
          placeholder="Buscar por nome ou responsável"
        />
        <div
          className="inline-flex shrink-0 items-center gap-0.5 rounded-ds-pill border border-ds-hairline bg-ds-canvas p-0.5"
          role="group"
          aria-label="Modo de visualização"
        >
          <IconButton
            label="Grade"
            size="md"
            aria-pressed={view === "grid"}
            onClick={() => onViewChange("grid")}
            className={
              view === "grid"
                ? "bg-ds-primary/10 text-ds-primary"
                : undefined
            }
          >
            <GridIcon className="size-4" />
          </IconButton>
          <IconButton
            label="Lista"
            size="md"
            aria-pressed={view === "list"}
            onClick={() => onViewChange("list")}
            className={
              view === "list"
                ? "bg-ds-primary/10 text-ds-primary"
                : undefined
            }
          >
            <ListIcon className="size-4" />
          </IconButton>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {KIND_FILTERS.map((item) => (
          <Chip
            key={item.id}
            size="dense"
            selected={kind === item.id}
            onClick={() => onKindChange(item.id)}
          >
            {item.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}

export function FilesPage() {
  const [folderId, setFolderId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<KindFilter>("all");
  const [view, setView] = useState<FilesViewMode>("grid");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const currentFolder = useMemo(
    () => FILES.find((file) => file.id === folderId) ?? null,
    [folderId],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FILES.filter((file) => {
      if (file.parentId !== folderId) return false;
      if (kind !== "all" && file.kind !== kind) return false;
      if (!q) return true;
      return (
        file.name.toLowerCase().includes(q) ||
        file.owner.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      if (a.kind === "folder" && b.kind !== "folder") return -1;
      if (a.kind !== "folder" && b.kind === "folder") return 1;
      return a.name.localeCompare(b.name, "pt-BR");
    });
  }, [folderId, kind, query]);

  const openFile = (file: FileItem) => {
    if (file.kind === "folder") {
      setFolderId(file.id);
      setQuery("");
      setKind("all");
      return;
    }
    setToast(`Abrindo ${file.name}`);
  };

  const showToast = (message: string) => setToast(message);

  const columns: TableColumn<FileItem>[] = [
    {
      key: "name",
      header: "Nome",
      primary: true,
      sticky: "left",
      sortable: true,
      sortValue: (row) => row.name,
      render: (row) => (
        <div className="flex min-w-0 items-center gap-3">
          <FileKindTile kind={row.kind} />
          <div className="min-w-0">
            <Text variant="body-strong" className="line-clamp-1">
              {row.name}
            </Text>
            <Text variant="fine-print" tone="muted-48" className="mt-0.5 block sm:hidden">
              {KIND_LABEL[row.kind]}
            </Text>
          </div>
          {row.shared ? (
            <Badge tone="neutral" size="dense" className="hidden shrink-0 sm:inline-flex">
              Compartilhado
            </Badge>
          ) : null}
        </div>
      ),
    },
    {
      key: "kind",
      header: "Tipo",
      className: "hidden md:table-cell",
      sortable: true,
      sortValue: (row) => KIND_LABEL[row.kind],
      render: (row) => (
        <Text variant="caption" tone="muted-80">
          {KIND_LABEL[row.kind]}
        </Text>
      ),
    },
    {
      key: "owner",
      header: "Responsável",
      className: "hidden lg:table-cell",
      sortable: true,
      sortValue: (row) => row.owner,
      render: (row) => (
        <Text variant="caption" tone="muted-80">
          {row.owner}
        </Text>
      ),
    },
    {
      key: "updated",
      header: "Atualizado",
      className: "hidden sm:table-cell",
      sortable: true,
      sortValue: (row) => row.updatedAt,
      render: (row) => (
        <Text variant="caption" tone="muted-80">
          {row.updatedAt}
        </Text>
      ),
    },
    {
      key: "size",
      header: "Tamanho",
      align: "right",
      sortable: true,
      sortValue: (row) =>
        row.kind === "folder" ? row.itemCount ?? 0 : row.size,
      render: (row) => (
        <Text variant="caption" tone="muted-80">
          {row.kind === "folder" ? `${row.itemCount ?? 0} itens` : row.size}
        </Text>
      ),
    },
    {
      key: "actions",
      header: "",
      sticky: "right",
      align: "right",
      width: "3rem",
      render: (row) => (
        <div
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          <DropdownMenu
            align="right"
            items={fileActions(row, openFile, showToast)}
            trigger={
              <IconButton label={`Ações de ${row.name}`}>
                <DotsIcon className="size-4" />
              </IconButton>
            }
          />
        </div>
      ),
    },
  ];

  const storagePct = Math.round(
    (FILES_STORAGE.usedGb / FILES_STORAGE.totalGb) * 100,
  );

  let body: ReactNode;
  if (visible.length === 0) {
    body = (
      <EmptyState
        title={query || kind !== "all" ? "Nenhum arquivo" : "Pasta vazia"}
        description={
          query || kind !== "all"
            ? "Ajuste a busca ou o filtro de tipo."
            : "Envie o primeiro arquivo nesta pasta."
        }
        action={
          <Button variant="primary" onClick={() => setUploadOpen(true)}>
            Upload
          </Button>
        }
      />
    );
  } else if (view === "grid") {
    body = (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((file) => (
          <FileCard
            key={file.id}
            file={file}
            onOpen={openFile}
            onToast={showToast}
          />
        ))}
      </div>
    );
  } else {
    body = (
      <Table
        columns={columns}
        rows={visible}
        rowKey={(row) => row.id}
        density="dense"
        onRowClick={openFile}
        footerLabel={`${visible.length} itens`}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title="Files"
        description="Biblioteca com pastas, grade/lista, filtros e ações por arquivo."
        actions={
          <>
            <Button variant="pearl" onClick={() => showToast("Nova pasta criada")}>
              Nova pasta
            </Button>
            <Button variant="primary" onClick={() => setUploadOpen(true)}>
              Upload
            </Button>
          </>
        }
      />

      {!folderId ? (
        <div className="mb-ds-lg grid gap-3 sm:grid-cols-3">
          <StatCard
            label="Armazenamento"
            value={`${FILES_STORAGE.usedGb} GB`}
            delta={`${storagePct}% de ${FILES_STORAGE.totalGb} GB`}
            deltaTone="neutral"
          />
          <StatCard
            label="Pastas"
            value={String(FILES_STORAGE.folders)}
            footer={
              <Text variant="fine-print" tone="muted-48">
                Na biblioteca
              </Text>
            }
          />
          <StatCard
            label="Arquivos"
            value={String(FILES_STORAGE.files)}
            footer={
              <Text variant="fine-print" tone="muted-48">
                Inclui subpastas
              </Text>
            }
          />
        </div>
      ) : null}

      {!folderId ? (
        <div className="mb-ds-lg rounded-ds-lg border border-ds-hairline bg-ds-canvas p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <Text variant="caption-strong">Uso do disco</Text>
            <Text variant="fine-print" tone="muted-48">
              {storagePct}% usado
            </Text>
          </div>
          <ProgressBar value={storagePct} />
        </div>
      ) : null}

      <FilesPath folder={currentFolder} onGoRoot={() => setFolderId(null)} />

      <FilesToolbar
        query={query}
        onQueryChange={setQuery}
        kind={kind}
        onKindChange={setKind}
        view={view}
        onViewChange={setView}
      />

      {body}

      <UploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUpload={() => {
          setUploadOpen(false);
          showToast("Upload concluído");
        }}
      />

      <Toast
        open={Boolean(toast)}
        onClose={() => setToast(null)}
        message={toast ?? ""}
        tone="success"
      />
    </div>
  );
}
