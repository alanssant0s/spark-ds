import { useState, type ReactNode } from "react";
import {
  ChartLineUp,
  CurrencyDollar,
  ListChecks,
  Pulse,
  Ticket,
  UsersThree,
} from "@phosphor-icons/react";
import {
  Alert,
  Autocomplete,
  Avatar,
  Badge,
  Banner,
  BrandLockup,
  Breadcrumb,
  Button,
  Checkbox,
  Chip,
  CommandSearch,
  ConfirmDialog,
  ContentCard,
  Drawer,
  DropdownMenu,
  EmptyState,
  FilterChip,
  IconButton,
  Link,
  LumenMark,
  Modal,
  NotificationsMenu,
  PageHeader,
  Pagination,
  ProductTile,
  ProgressBar,
  Radio,
  RadioGroup,
  SearchInput,
  Select,
  Skeleton,
  Sparkline,
  Spinner,
  StatCard,
  StoreCard,
  SurfaceHero,
  Switch,
  Table,
  Tabs,
  TabPanel,
  Text,
  TextArea,
  TextField,
  Toast,
  Tooltip,
  type ButtonVariant,
  type CommandSearchItem,
  type DropdownItem,
  type TextTone,
  type TextVariant,
} from "@innova/lumen-ds";
import {
  MarketingNav,
  marketingNavLinkClass,
} from "../components/MarketingNav";

const COLORS: { token: string; hex: string; className: string }[] = [
  { token: "primary", hex: "#0066cc", className: "bg-ds-primary" },
  { token: "primary-focus", hex: "#0071e3", className: "bg-ds-primary-focus" },
  { token: "primary-on-dark", hex: "#2997ff", className: "bg-ds-primary-on-dark" },
  { token: "ink", hex: "#1d1d1f", className: "bg-ds-ink" },
  { token: "canvas", hex: "#ffffff", className: "bg-ds-canvas border border-ds-hairline" },
  { token: "canvas-parchment", hex: "#f5f5f7", className: "bg-ds-canvas-parchment border border-ds-hairline" },
  { token: "surface-pearl", hex: "#fafafc", className: "bg-ds-surface-pearl border border-ds-hairline" },
  { token: "surface-tile-1", hex: "#272729", className: "bg-ds-surface-tile-1" },
  { token: "surface-black", hex: "#000000", className: "bg-ds-surface-black" },
  { token: "hairline", hex: "#e0e0e0", className: "bg-ds-hairline" },
  { token: "ink-muted-80", hex: "#333333", className: "bg-ds-ink-muted-80" },
  { token: "ink-muted-48", hex: "#7a7a7a", className: "bg-ds-ink-muted-48" },
];

const TYPE_ROWS: { variant: TextVariant; sample: string; meta: string }[] = [
  { variant: "hero-display", sample: "Hero display", meta: "56 / 600 / -0.28" },
  { variant: "display-lg", sample: "Display large", meta: "40 / 600 / 0" },
  { variant: "display-md", sample: "Display medium", meta: "34 / 600 / -0.374" },
  { variant: "lead", sample: "Lead — leitura espaçada", meta: "28 / 400" },
  { variant: "lead-airy", sample: "Lead airy — weight 300", meta: "24 / 300" },
  { variant: "tagline", sample: "Tagline", meta: "21 / 600" },
  { variant: "body-strong", sample: "Body strong", meta: "17 / 600" },
  { variant: "body", sample: "Body — ritmo Apple de 17px.", meta: "17 / 400 / 1.47" },
  { variant: "caption", sample: "Caption", meta: "14 / 400" },
  { variant: "caption-strong", sample: "Caption strong", meta: "14 / 600" },
  { variant: "fine-print", sample: "Fine print legal", meta: "12 / 400" },
  { variant: "micro-legal", sample: "Micro legal", meta: "10 / 400" },
  { variant: "nav-link", sample: "Nav link", meta: "12 / 400" },
];

const BUTTONS: { variant: ButtonVariant; label: string }[] = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "dark-utility", label: "Dark utility" },
  { variant: "pearl", label: "Pearl" },
  { variant: "store-hero", label: "Store hero" },
  { variant: "icon", label: "⌕" },
];

const RADII = [
  { token: "none", className: "rounded-ds-none" },
  { token: "xs", className: "rounded-ds-xs" },
  { token: "sm", className: "rounded-ds-sm" },
  { token: "md", className: "rounded-ds-md" },
  { token: "lg", className: "rounded-ds-lg" },
  { token: "pill", className: "rounded-ds-pill" },
];

const SPACING = [
  { token: "xxs", className: "w-ds-xxs" },
  { token: "xs", className: "w-ds-xs" },
  { token: "sm", className: "w-ds-sm" },
  { token: "md", className: "w-ds-md" },
  { token: "lg", className: "w-ds-lg" },
  { token: "xl", className: "w-ds-xl" },
  { token: "xxl", className: "w-ds-xxl" },
  { token: "section", className: "w-20" },
];

const SECTIONS = [
  { id: "cores", label: "Cores" },
  { id: "tipo", label: "Tipo" },
  { id: "marca", label: "Marca" },
  { id: "botoes", label: "Botões" },
  { id: "forms", label: "Forms" },
  { id: "busca", label: "Busca" },
  { id: "feedback", label: "Feedback" },
  { id: "overlay", label: "Overlay" },
  { id: "navegacao", label: "Navegação" },
  { id: "data", label: "Data" },
  { id: "cards", label: "Cards" },
  { id: "tiles", label: "Tiles" },
  { id: "espaco", label: "Espaço" },
  { id: "regras", label: "Regras" },
] as const;

const ROLE_OPTIONS = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];

const PRIORITY_OPTIONS = [
  { value: "high", label: "Alta" },
  { value: "medium", label: "Média" },
  { value: "low", label: "Baixa" },
];

type ComponentsPageProps = {
  onOpenStore?: () => void;
  onOpenLanding?: () => void;
};

export function ComponentsPage({ onOpenStore, onOpenLanding }: ComponentsPageProps) {
  const [chip, setChip] = useState("256GB");
  const [tone, setTone] = useState<TextTone>("ink");
  const [role, setRole] = useState("editor");
  const [priority, setPriority] = useState("medium");
  const [notify, setNotify] = useState(true);
  const [terms, setTerms] = useState(true);
  const [email, setEmail] = useState("ana@innova.com");
  const [notes, setNotes] = useState("");
  const [demoToast, setDemoToast] = useState(false);
  const [toastTone, setToastTone] = useState<"success" | "info" | "warning" | "error">(
    "success",
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [plan, setPlan] = useState("pro");
  const [city, setCity] = useState("sp");
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [demoTab, setDemoTab] = useState("conta");
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(["PDF", "Compartilhado"]);

  const dropdownItems: DropdownItem[] = [
    { id: "open", label: "Abrir", onSelect: () => undefined },
    { id: "share", label: "Compartilhar", onSelect: () => undefined },
    {
      id: "delete",
      label: "Excluir",
      danger: true,
      onSelect: () => setConfirmOpen(true),
    },
  ];

  const commandItems: CommandSearchItem[] = [
    {
      id: "c-landing",
      label: "Landing",
      section: "Marketing",
      description: "Voltar à LP",
      onSelect: () => onOpenLanding?.(),
    },
    {
      id: "c-store",
      label: "Store",
      section: "Marketing",
      description: "Loja do DS",
      onSelect: () => onOpenStore?.(),
    },
    {
      id: "c-forms",
      label: "Forms",
      section: "Components",
      description: "Ir à seção Forms",
      onSelect: () => document.getElementById("forms")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      id: "c-busca",
      label: "Busca",
      section: "Components",
      description: "CommandSearch & SearchInput",
      onSelect: () => document.getElementById("busca")?.scrollIntoView({ behavior: "smooth" }),
    },
  ];

  return (
    <main className="min-h-[calc(100vh-88px)] bg-ds-canvas pb-20">
      <MarketingNav
        surface="canvas"
        onLogoClick={onOpenLanding}
        actions={
          <>
            <Button
              variant="pearl"
              className="hidden sm:inline-flex"
              onClick={onOpenStore}
            >
              Store
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                document.getElementById("forms")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver forms
            </Button>
          </>
        }
      >
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={marketingNavLinkClass}
          >
            {section.label}
          </a>
        ))}
      </MarketingNav>

      <section className="px-6 py-ds-xxl md:px-20">
        <div className="mx-auto max-w-[1100px]">
          <Text variant="display-lg">Catálogo do DS</Text>
          <Text variant="lead" className="mt-ds-xs max-w-[48ch]">
            Primitives Lumen via tokens `ds-*` — feedback, overlays, navegação, IconButton,
            marca e o restante do sistema.
          </Text>
        </div>
      </section>

      {/* Colors */}
      <Section id="cores" title="Cores" subtitle="Um Action Blue. Superfícies clear/dark. Sem gradientes decorativos.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {COLORS.map((color) => (
            <div key={color.token} className="overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas">
              <div className={`h-24 ${color.className}`} />
              <div className="p-3">
                <Text variant="caption-strong" as="p">
                  {color.token}
                </Text>
                <Text variant="fine-print" tone="muted-48" as="p" className="mt-1">
                  {color.hex}
                </Text>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section id="tipo" title="Tipografia" subtitle="SF Pro Display + Text. Ladder 300 / 400 / 600 — sem 500.">
        <div className="mb-ds-lg flex flex-wrap gap-ds-sm">
          {(
            [
              ["ink", "Ink"],
              ["muted-80", "Muted 80"],
              ["muted-48", "Muted 48"],
              ["primary", "Primary"],
            ] as const
          ).map(([value, label]) => (
            <Chip
              key={value}
              selected={tone === value}
              onClick={() => setTone(value)}
            >
              {label}
            </Chip>
          ))}
        </div>
        <div className="space-y-6 rounded-ds-lg border border-ds-hairline bg-ds-canvas-parchment p-ds-lg">
          {TYPE_ROWS.map((row) => (
            <div
              key={row.variant}
              className="grid gap-2 border-b border-ds-hairline pb-4 last:border-0 last:pb-0 md:grid-cols-[1fr_140px]"
            >
              <Text variant={row.variant} tone={tone}>
                {row.sample}
              </Text>
              <Text variant="fine-print" tone="muted-48" className="md:text-right">
                {row.meta}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="marca"
        title="Marca"
        subtitle="LumenMark e BrandLockup — usados no AppShell, Auth e marketing."
      >
        <div className="grid gap-ds-lg sm:grid-cols-2">
          <Panel title="LumenMark">
            <div className="flex flex-wrap items-end gap-6">
              <LumenMark width={48} height={48} />
              <LumenMark width={32} height={32} />
              <LumenMark variant="mono" width={32} height={32} className="text-ds-ink" />
            </div>
          </Panel>
          <Panel title="BrandLockup">
            <div className="space-y-4">
              <BrandLockup />
              <div className="rounded-ds-md bg-ds-surface-tile-1 p-4">
                <BrandLockup className="text-ds-on-dark" />
              </div>
            </div>
          </Panel>
        </div>
      </Section>

      {/* Buttons */}
      <Section
        id="botoes"
        title="Botões"
        subtitle="Weight 500 · sm 36 · md 40 · lg 50. IconButton para ações de linha (cursor pointer)."
      >
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Light surface" className="bg-ds-canvas">
            <div className="flex flex-wrap items-center gap-ds-sm">
              {BUTTONS.map((item) => (
                <Button key={item.variant} variant={item.variant} aria-label={item.variant}>
                  {item.label}
                </Button>
              ))}
            </div>
            <div className="mt-ds-md flex flex-wrap items-center gap-ds-sm">
              <Button size="sm" variant="primary">
                sm · nav
              </Button>
              <Button size="md" variant="primary">
                md · page
              </Button>
              <Button size="lg" variant="primary">
                lg · signup
              </Button>
            </div>
            <div className="mt-ds-md flex flex-wrap items-center gap-1 border-t border-ds-hairline pt-ds-md">
              <Text variant="caption" tone="muted-48" className="mr-2">
                IconButton
              </Text>
              <IconButton label="Ver">
                <EyeGlyph />
              </IconButton>
              <IconButton label="Editar">
                <PencilGlyph />
              </IconButton>
              <IconButton label="Mais" size="md">
                <MoreGlyph />
              </IconButton>
              <DropdownMenu
                align="right"
                items={dropdownItems}
                trigger={
                  <IconButton label="Menu de ações">
                    <MoreGlyph />
                  </IconButton>
                }
              />
            </div>
          </Panel>
          <Panel title="Dark surface" tone="dark" className="bg-ds-surface-tile-1">
            <div className="flex flex-wrap items-center gap-ds-sm">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary" onDark>
                Secondary
              </Button>
              <Button variant="pearl" onDark>
                Pearl
              </Button>
              <Button variant="icon" onDark aria-label="Ícone">
                ⌕
              </Button>
              <Button variant="ghost" onDark>
                Ghost
              </Button>
              <Link href="#" onDark>
                Link on dark
              </Link>
            </div>
          </Panel>
        </div>
        <Table
          className="mt-ds-lg"
          columns={[
            {
              key: "variant",
              header: "Variant",
              primary: true,
              render: (row) => <Text variant="body-strong">{row.variant}</Text>,
            },
            {
              key: "use",
              header: "Uso",
              render: (row) => (
                <Text variant="body" tone="muted-80">
                  {row.use}
                </Text>
              ),
            },
            {
              key: "radius",
              header: "Radius",
              align: "right",
              render: (row) => (
                <Badge tone="neutral">{row.radius}</Badge>
              ),
            },
          ]}
          rows={[
            { variant: "primary", use: "CTA principal", radius: "pill" },
            { variant: "secondary", use: "Segundo CTA (ghost pill)", radius: "pill" },
            { variant: "dark-utility", use: "Sign in / bag / utilitário", radius: "sm" },
            { variant: "pearl", use: "Ação secundária em card", radius: "md" },
            { variant: "store-hero", use: "Hero da store (weight 300)", radius: "pill" },
            { variant: "icon", use: "Controle sobre foto (44×44)", radius: "full" },
          ]}
          rowKey={(row) => row.variant}
        />
      </Section>

      {/* Forms */}
      <Section
        id="forms"
        title="Forms"
        subtitle="Controles pill (44px), Select listbox custom, TextArea lg, Checkbox/Switch alinhados ao Action Blue."
      >
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Campos vivos">
            <div className="space-y-4">
              <TextField
                label="E-mail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ana@innova.com"
                hint="Usado no login e convites."
              />
              <Select
                label="Papel"
                options={ROLE_OPTIONS}
                value={role}
                onValueChange={setRole}
                placeholder="Selecionar papel"
              />
              <Select
                label="Prioridade"
                options={PRIORITY_OPTIONS}
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              />
              <TextArea
                label="Notas"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Contexto opcional"
                rows={3}
              />
              <Autocomplete
                label="Cidade"
                options={[
                  { value: "sp", label: "São Paulo" },
                  { value: "rj", label: "Rio de Janeiro" },
                  { value: "bh", label: "Belo Horizonte" },
                  { value: "poa", label: "Porto Alegre" },
                ]}
                value={city}
                onValueChange={setCity}
                placeholder="Buscar cidade"
              />
              <RadioGroup
                name="plan"
                label="Plano"
                value={plan}
                onValueChange={setPlan}
                direction="horizontal"
              >
                <Radio value="free" label="Free" />
                <Radio value="pro" label="Pro" />
                <Radio value="enterprise" label="Enterprise" />
              </RadioGroup>
              <Checkbox
                label="Aceito os termos de uso"
                checked={terms}
                onChange={(event) => setTerms(event.target.checked)}
              />
              <Switch
                checked={notify}
                onCheckedChange={setNotify}
                label="Receber notificações"
              />
            </div>
            <div className="mt-5 rounded-ds-md bg-ds-canvas-parchment px-3 py-2">
              <Text variant="fine-print" tone="muted-48">
                Estado · {email || "—"} · {role} · {priority} · notify{" "}
                {notify ? "on" : "off"} · terms {terms ? "ok" : "no"}
              </Text>
            </div>
          </Panel>

          <div className="space-y-ds-lg">
            <Panel title="Estados">
              <div className="space-y-4">
                <TextField label="Normal" placeholder="Placeholder" />
                <TextField
                  label="Com trailing"
                  type="password"
                  defaultValue="••••••••"
                  trailing={
                    <span className="px-1 font-ds-text text-ds-caption text-ds-ink-muted-48" aria-hidden>
                      ver
                    </span>
                  }
                />
                <TextField
                  label="Com erro"
                  defaultValue="texto inválido"
                  error="Informe um e-mail válido."
                />
                <TextField label="Desabilitado" defaultValue="Somente leitura" disabled />
                <Select
                  label="Select desabilitado"
                  options={ROLE_OPTIONS}
                  defaultValue="viewer"
                  disabled
                />
                <Select
                  label="Select com erro"
                  options={PRIORITY_OPTIONS}
                  placeholder="Escolha"
                  error="Prioridade obrigatória."
                />
              </div>
            </Panel>
            <Panel title="Chips (configurator)">
              <Text variant="caption" tone="muted-80" className="mb-3 block">
                Selected = border 2px Focus Blue.
              </Text>
              <div className="flex flex-wrap gap-ds-sm">
                {["128GB", "256GB", "512GB", "1TB"].map((option) => (
                  <Chip
                    key={option}
                    selected={chip === option}
                    onClick={() => setChip(option)}
                  >
                    {option}
                  </Chip>
                ))}
              </div>
            </Panel>
          </div>
        </div>

        <Table
          className="mt-ds-lg"
          columns={[
            {
              key: "control",
              header: "Controle",
              primary: true,
              render: (row) => <Text variant="body-strong">{row.control}</Text>,
            },
            {
              key: "shape",
              header: "Shape",
              render: (row) => <Badge tone="neutral">{row.shape}</Badge>,
            },
            {
              key: "notes",
              header: "Notas",
              render: (row) => (
                <Text variant="body" tone="muted-80">
                  {row.notes}
                </Text>
              ),
            },
          ]}
          rows={[
            {
              control: "TextField",
              shape: "pill 44",
              notes: "Border black/8 · focus ring Focus Blue",
            },
            {
              control: "Select",
              shape: "pill + listbox",
              notes: "Custom portal menu · chevron · check no item",
            },
            {
              control: "TextArea",
              shape: "rounded-lg",
              notes: "Mesmo border/focus do TextField",
            },
            {
              control: "Checkbox",
              shape: "5px",
              notes: "Fill Action Blue quando checked",
            },
            {
              control: "Switch",
              shape: "pill",
              notes: "Track primary / hairline",
            },
            {
              control: "SearchInput",
              shape: "pill 44",
              notes: "Ícone leading 14px muted",
            },
          ]}
          rowKey={(row) => row.control}
        />
      </Section>

      <Section
        id="busca"
        title="Busca"
        subtitle="SearchInput para filtros locais · CommandSearch (⌘K) no shell, estilo Vuexy."
      >
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="SearchInput">
            <SearchInput placeholder="Buscar componentes, tokens…" />
            <Text variant="caption" tone="muted-48" className="mt-3 block">
              Usar em toolbars de lista, board e mailbox.
            </Text>
          </Panel>
          <Panel title="CommandSearch">
            <CommandSearch
              items={commandItems}
              placeholder="Buscar no catálogo…"
            />
            <Text variant="caption" tone="muted-48" className="mt-3 block">
              Clique ou ⌘K / Ctrl K — overlay em portal acima do chrome.
            </Text>
          </Panel>
        </div>
      </Section>

      <Section
        id="feedback"
        title="Feedback"
        subtitle="Alert, Toast, Banner, Skeleton, Badge, EmptyState — tons semânticos estáveis."
      >
        <div className="mb-ds-lg overflow-hidden rounded-ds-lg">
          <Banner
            tone="info"
            action={
              <Button variant="pearl" size="sm" onDark>
                Ver detalhes
              </Button>
            }
          >
            Banner full-bleed para avisos de sistema ou manutenção.
          </Banner>
        </div>
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Alert">
            <div className="space-y-3">
              <Alert tone="info" title="Info">
                Mensagem informativa mock.
              </Alert>
              <Alert tone="success" title="Sucesso">
                Ação concluída.
              </Alert>
              <Alert tone="warning" title="Atenção">
                Revise os campos antes de continuar.
              </Alert>
              {!alertDismissed ? (
                <Alert
                  tone="error"
                  title="Erro"
                  onClose={() => setAlertDismissed(true)}
                  action={
                    <Button variant="pearl" size="sm">
                      Tentar de novo
                    </Button>
                  }
                >
                  Algo falhou no cliente.
                </Alert>
              ) : (
                <Button variant="pearl" size="sm" onClick={() => setAlertDismissed(false)}>
                  Restaurar alerta
                </Button>
              )}
            </div>
          </Panel>
          <Panel title="Toast, badge & skeleton">
            <div className="mb-4 flex flex-wrap gap-2">
              {(
                [
                  ["success", "Sucesso"],
                  ["info", "Info"],
                  ["warning", "Aviso"],
                  ["error", "Erro"],
                ] as const
              ).map(([tone, label]) => (
                <Button
                  key={tone}
                  variant="pearl"
                  size="sm"
                  onClick={() => {
                    setToastTone(tone);
                    setDemoToast(true);
                  }}
                >
                  Toast {label}
                </Button>
              ))}
            </div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge tone="primary">Nova</Badge>
              <Badge tone="success">Pago</Badge>
              <Badge tone="warning" size="dense">
                Pendente
              </Badge>
              <Badge tone="danger" size="dense">
                Atrasado
              </Badge>
              <Spinner />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
            <Toast
              open={demoToast}
              onClose={() => setDemoToast(false)}
              tone={toastTone}
              title={
                toastTone === "success"
                  ? "Salvo"
                  : toastTone === "error"
                    ? "Falha"
                    : toastTone === "warning"
                      ? "Atenção"
                      : "Info"
              }
              message="Preferências atualizadas com sucesso."
              placement="top-right"
            />
          </Panel>
        </div>
        <div className="mt-ds-lg grid gap-ds-lg lg:grid-cols-2">
          <Panel title="EmptyState">
            <EmptyState
              title="Sem itens"
              description="Estado vazio padrão."
              action={<Button variant="primary">Criar</Button>}
            />
          </Panel>
          <Panel title="FilterChip">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <FilterChip
                  key={filter}
                  label={filter}
                  onRemove={() =>
                    setFilters((prev) => prev.filter((item) => item !== filter))
                  }
                />
              ))}
              {filters.length === 0 ? (
                <Button
                  variant="pearl"
                  size="sm"
                  onClick={() => setFilters(["PDF", "Compartilhado"])}
                >
                  Restaurar filtros
                </Button>
              ) : null}
            </div>
          </Panel>
        </div>
      </Section>

      <Section
        id="overlay"
        title="Overlay"
        subtitle="Modal, Drawer, ConfirmDialog, Tooltip, DropdownMenu e NotificationsMenu — portal."
      >
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Modal, drawer & confirm">
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                Abrir modal
              </Button>
              <Button variant="pearl" onClick={() => setDrawerOpen(true)}>
                Abrir drawer
              </Button>
              <Tooltip content="Exclui o registro (com confirmação).">
                <Button variant="pearl" onClick={() => setConfirmOpen(true)}>
                  Confirmar exclusão
                </Button>
              </Tooltip>
            </div>
            <Drawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              title="Detalhe lateral"
              description="Painel para filtros ou inspeção rápida."
              footer={
                <Button variant="primary" onClick={() => setDrawerOpen(false)}>
                  Fechar
                </Button>
              }
            >
              <Text variant="body" tone="muted-80">
                Conteúdo do drawer — útil para filtros densos sem sair da lista.
              </Text>
            </Drawer>
            <Modal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Editar registro"
              description="Exemplo de formulário em modal."
              footer={
                <>
                  <Button variant="pearl" onClick={() => setModalOpen(false)}>
                    Cancelar
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => {
                      setModalOpen(false);
                      setToastTone("success");
                      setDemoToast(true);
                    }}
                  >
                    Salvar
                  </Button>
                </>
              }
            >
              <div className="space-y-3">
                <TextField label="Título" defaultValue="Cadastro de lideranças" />
                <Select
                  label="Status"
                  options={[
                    { value: "open", label: "Aberto" },
                    { value: "progress", label: "Em progresso" },
                    { value: "done", label: "Concluído" },
                  ]}
                  defaultValue="progress"
                />
              </div>
            </Modal>
            <ConfirmDialog
              open={confirmOpen}
              title="Excluir item?"
              description="Essa ação move o registro para a lixeira. Você pode desfazer em até 30 dias."
              confirmLabel="Excluir"
              tone="danger"
              onCancel={() => setConfirmOpen(false)}
              onConfirm={() => {
                setConfirmOpen(false);
                setToastTone("warning");
                setDemoToast(true);
              }}
            />
          </Panel>
          <Panel title="Dropdown & alertas">
            <div className="flex flex-wrap items-center gap-3">
              <DropdownMenu
                align="left"
                header="Ações"
                items={dropdownItems}
                trigger={
                  <Button variant="pearl" size="sm">
                    Abrir menu
                  </Button>
                }
              />
              <NotificationsMenu
                unreadCount={2}
                onViewAll={() => {
                  setToastTone("info");
                  setDemoToast(true);
                }}
                items={[
                  {
                    id: "n1",
                    text: "Novo convite de equipe",
                    read: false,
                    timeLabel: "há 12 min",
                  },
                  {
                    id: "n2",
                    text: "Fatura INV-2042 disponível",
                    read: false,
                    timeLabel: "há 1 h",
                  },
                  {
                    id: "n3",
                    text: "Release DS publicado",
                    read: true,
                    timeLabel: "ontem",
                  },
                ]}
              />
            </div>
            <Text variant="caption" tone="muted-48" className="mt-3 block">
              Clique no sino — painel em portal com contraste correto no chrome.
            </Text>
          </Panel>
        </div>
      </Section>

      <Section
        id="navegacao"
        title="Navegação"
        subtitle="PageHeader, Breadcrumb, Tabs e Pagination — padrões de módulo operacional."
      >
        <Panel title="PageHeader">
          <PageHeader
            title="Registros"
            description="Lista operacional com breadcrumb e ações."
            breadcrumb={[
              { label: "App", onClick: () => undefined },
              { label: "Registros" },
            ]}
            actions={
              <>
                <Button variant="pearl" size="sm">
                  Exportar
                </Button>
                <Button variant="primary" size="sm">
                  Novo
                </Button>
              </>
            }
          />
        </Panel>
        <div className="mt-ds-lg grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Breadcrumb & Tabs">
            <Breadcrumb
              className="mb-4"
              items={[
                { label: "Home", onClick: () => undefined },
                { label: "Configurações", onClick: () => undefined },
                { label: "Conta" },
              ]}
            />
            <Tabs
              items={[
                { id: "conta", label: "Conta" },
                { id: "seguranca", label: "Segurança" },
                { id: "aparencia", label: "Aparência" },
              ]}
              value={demoTab}
              onChange={setDemoTab}
            />
            <TabPanel when="conta" active={demoTab} className="mt-4">
              <Text variant="body">Painel Conta — preferências do usuário.</Text>
            </TabPanel>
            <TabPanel when="seguranca" active={demoTab} className="mt-4">
              <Text variant="body">Painel Segurança — 2FA e sessões.</Text>
            </TabPanel>
            <TabPanel when="aparencia" active={demoTab} className="mt-4">
              <Text variant="body">Painel Aparência — tema e layout.</Text>
            </TabPanel>
          </Panel>
          <Panel title="Pagination">
            <Pagination page={page} totalPages={8} onPageChange={setPage} />
          </Panel>
        </div>
      </Section>

      <Section
        id="data"
        title="Data display"
        subtitle="StatCard, Table com ordenação (clique no header · asc → desc → off) e densidade densa."
      >
        <div className="mb-ds-lg grid gap-ds-lg sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Registros"
            value="128"
            delta="+12%"
            deltaTone="up"
            hint="vs semana"
            icon={<ListChecks size={18} weight="bold" aria-hidden />}
            sparkline={[48, 52, 49, 61, 70, 68, 80, 92]}
          />
          <StatCard
            label="Tickets"
            value="14"
            delta="-3%"
            deltaTone="down"
            hint="fila aberta"
            icon={<Ticket size={18} weight="bold" aria-hidden />}
            sparkline={[22, 20, 24, 19, 17, 16, 15, 14]}
          />
          <StatCard
            label="MRR"
            value="R$ 8,4k"
            delta="+4,2%"
            deltaTone="up"
            hint="MoM"
            icon={<CurrencyDollar size={18} weight="bold" aria-hidden />}
            sparkline={[5.2, 5.8, 6.1, 6.4, 7.0, 7.4, 7.9, 8.4]}
          />
          <StatCard
            label="NPS"
            value="54"
            delta="+3"
            deltaTone="up"
            hint="90 dias"
            icon={<Pulse size={18} weight="bold" aria-hidden />}
            sparkline={[44, 46, 48, 49, 50, 51, 52, 54]}
            footer={<ProgressBar value={54} label="Score" />}
          />
        </div>
        <Text variant="caption-strong" className="mb-3 block">
          Compact · filtros clicáveis
        </Text>
        <div className="mb-ds-lg grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            density="compact"
            label="Todos"
            value="248"
            selected
            onClick={() => undefined}
            icon={<UsersThree size={16} weight="bold" aria-hidden />}
          />
          <StatCard
            density="compact"
            label="Ativos"
            value="186"
            delta="+8"
            deltaTone="up"
            onClick={() => undefined}
          />
          <StatCard
            density="compact"
            label="Risco"
            value="12"
            delta="P1"
            deltaTone="down"
            onClick={() => undefined}
          />
          <StatCard
            density="compact"
            label="SLA"
            value="91%"
            delta="+2 pp"
            deltaTone="up"
            onClick={() => undefined}
          />
        </div>
        <div className="mb-ds-lg flex flex-wrap items-center gap-6">
          <Avatar name="Ana Silva" size="lg" />
          <Avatar name="João Lima" size="md" />
          <Avatar name="Maria" size="sm" />
          <div className="w-48">
            <ProgressBar value={72} label="Progresso" />
          </div>
          <div className="w-40">
            <Text variant="caption" tone="muted-80" className="mb-2 block">
              Sparkline solo
            </Text>
            <Sparkline values={[12, 18, 14, 22, 28, 24, 32]} tone="primary" />
          </div>
        </div>
        <Table
          density="dense"
          defaultSort={{ key: "name", direction: "asc" }}
          columns={[
            {
              key: "name",
              header: "Registro",
              primary: true,
              sticky: "left",
              sortable: true,
              sortValue: (row) => row.name,
              render: (row) => (
                <div>
                  <Text variant="body-strong">{row.name}</Text>
                  <Text variant="fine-print" tone="muted-48" className="mt-0.5 block">
                    {row.owner}
                  </Text>
                </div>
              ),
            },
            {
              key: "status",
              header: "Status",
              sortable: true,
              sortValue: (row) =>
                row.status === "open" ? 0 : row.status === "progress" ? 1 : 2,
              render: (row) => (
                <Badge
                  tone={
                    row.status === "done"
                      ? "success"
                      : row.status === "open"
                        ? "warning"
                        : "primary"
                  }
                  size="dense"
                >
                  {row.status}
                </Badge>
              ),
            },
            {
              key: "updated",
              header: "Atualizado",
              sortable: true,
              sortValue: (row) => row.updatedSort,
              render: (row) => (
                <Text variant="caption" tone="muted-80">
                  {row.updated}
                </Text>
              ),
            },
            {
              key: "actions",
              header: "Ações",
              align: "center",
              sticky: "right",
              width: "7.5rem",
              render: (row) => (
                <div
                  className="flex items-center justify-center gap-0"
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                >
                  <IconButton label={`Ver ${row.name}`}>
                    <EyeGlyph />
                  </IconButton>
                  <IconButton label={`Editar ${row.name}`}>
                    <PencilGlyph />
                  </IconButton>
                  <DropdownMenu
                    align="right"
                    items={dropdownItems}
                    trigger={
                      <IconButton label={`Mais · ${row.name}`}>
                        <MoreGlyph />
                      </IconButton>
                    }
                  />
                </div>
              ),
            },
          ]}
          rows={[
            { id: "1", name: "Cadastro de lideranças", owner: "Ana Silva", status: "progress", updated: "Hoje", updatedSort: 0 },
            { id: "2", name: "Meta de votos — Parnaíba", owner: "João Lima", status: "open", updated: "Ontem", updatedSort: 1 },
            { id: "3", name: "Agenda de campo", owner: "Maria Costa", status: "done", updated: "2 dias", updatedSort: 2 },
            { id: "4", name: "Cruzamento de urnas", owner: "Pedro Alves", status: "progress", updated: "3 dias", updatedSort: 3 },
            { id: "5", name: "Indicações — Barras", owner: "Lucia Mendes", status: "open", updated: "4 dias", updatedSort: 4 },
            { id: "6", name: "Demanda habitação", owner: "Carlos Nunes", status: "done", updated: "1 sem", updatedSort: 7 },
            { id: "7", name: "Mapeamento de zona", owner: "Beatriz Rocha", status: "open", updated: "Hoje", updatedSort: 0 },
            { id: "8", name: "Relatório de cobertura", owner: "Diego Martins", status: "progress", updated: "Ontem", updatedSort: 1 },
          ]}
          rowKey={(row) => row.id}
          footerLabel="8 registros · clique no header para ordenar"
        />
      </Section>

      {/* Cards */}
      <Section
        id="cards"
        title="Cards"
        subtitle="SurfaceHero, ContentCard, StoreCard — luz do accent, profundidade e indicadores."
      >
        <div className="mb-ds-xl">
          <SurfaceHero
            live
            eyebrow="Momento de abertura"
            title="O tema com presença"
            description="Abertura limpa com pulso ao vivo — sem wash de accent."
            actions={
              <Button variant="primary" size="sm">
                Sentir o tema
              </Button>
            }
          />
        </div>
        <Text variant="caption-strong" className="mb-3 block">
          ContentCard · indicadores e status
        </Text>
        <div className="mb-ds-xl grid gap-ds-lg sm:grid-cols-2 lg:grid-cols-3">
          <ContentCard
            eyebrow="Canal"
            title="Orgânico"
            description="38% do tráfego · tendência positiva no período."
            indicator={<Badge tone="success" size="dense">+6,2%</Badge>}
            meta={<Sparkline values={[22, 28, 26, 34, 40, 44, 48]} tone="success" />}
            footer={
              <Text variant="fine-print" tone="muted-48">
                Últimos 30 dias
              </Text>
            }
          />
          <ContentCard
            tone="pearl"
            eyebrow="Meta"
            title="Trials do mês"
            description="Ativar 600 trials até o fechamento."
            indicator={<Badge tone="primary">420 / 600</Badge>}
            meta={<ProgressBar value={70} label="Progresso" />}
            action={
              <Button variant="secondary" size="sm">
                Detalhe
              </Button>
            }
          />
          <ContentCard
            tone="dark"
            eyebrow="Alerta"
            title="Latência API ↑"
            description="p95 em 780ms · investigar deploy recente."
            indicator={<Badge tone="warning" size="dense">live</Badge>}
            meta={<Sparkline values={[320, 360, 410, 520, 640, 780]} tone="danger" />}
            action={
              <Button variant="pearl" size="sm" onDark>
                Investigar
              </Button>
            }
          />
          <ContentCard
            eyebrow="Capacidade"
            title="Seats · workspace"
            description="9 de 12 seats ocupados neste plano."
            indicator={
              <span className="inline-flex size-9 items-center justify-center rounded-ds-md bg-ds-primary/10 text-ds-primary">
                <ChartLineUp size={18} weight="bold" aria-hidden />
              </span>
            }
            meta={<ProgressBar value={75} label="Uso" />}
            action={
              <Button variant="pearl" size="sm">
                Upgrade
              </Button>
            }
          />
          <ContentCard
            eyebrow="Equipe"
            title="Onboarding CS"
            description="4 contas novas aguardando kickoff esta semana."
            indicator={<Badge tone="neutral" size="dense">fila</Badge>}
            meta={
              <div className="flex -space-x-2">
                <Avatar name="Ana Silva" size="sm" />
                <Avatar name="João Lima" size="sm" />
                <Avatar name="Maria Costa" size="sm" />
              </div>
            }
            footer={
              <Text variant="fine-print" tone="muted-48">
                Responsável: Ana
              </Text>
            }
          />
          <ContentCard
            eyebrow="Release"
            title="DS Apple"
            description="Tokens e componentes publicados no registry privado."
            indicator={<Badge tone="success" size="dense">shipped</Badge>}
            action={
              <Button variant="secondary" size="sm">
                Changelog
              </Button>
            }
          />
        </div>

        <Text variant="caption-strong" className="mb-3 block">
          StoreCard · vitrine
        </Text>
        <div className="grid gap-ds-lg sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Store Card", price: "Token ready", tone: "bg-ds-primary" },
            { title: "Help Card", price: "Sob consulta", tone: "bg-ds-ink" },
            { title: "Service Card", price: "Pacote", tone: "bg-ds-surface-tile-1" },
          ].map((item) => (
            <StoreCard
              key={item.title}
              title={item.title}
              price={item.price}
              action={{ label: "Saiba mais", href: "#cards" }}
              image={
                <div className="flex aspect-square items-center justify-center bg-ds-surface-pearl">
                  <div className={`size-24 rounded-ds-lg shadow-ds-product ${item.tone}`} />
                </div>
              }
            />
          ))}
        </div>
      </Section>

      {/* Tiles */}
      <section id="tiles" className="scroll-mt-40 py-ds-xxl">
        <div className="mx-auto mb-ds-xl max-w-[1100px] px-6 md:px-20">
          <Text variant="display-md">Product tiles</Text>
          <Text variant="body" tone="muted-80" className="mt-2 max-w-2xl">
            Full-bleed. A cor da superfície é o divisor — sem borda no tile.
          </Text>
        </div>
        <div className="grid md:grid-cols-2">
          <ProductTile
            surface="light"
            compact
            title="Light tile"
            tagline="Canvas branco. CTAs em Action Blue."
            primaryAction={{ label: "Saiba mais" }}
            secondaryAction={{ label: "Comprar" }}
          />
          <ProductTile
            surface="dark"
            compact
            title="Dark tile"
            tagline="Near-black #272729. Links usam Sky Blue."
            primaryAction={{ label: "Saiba mais" }}
            secondaryAction={{ label: "Docs" }}
          />
        </div>
        <ProductTile
          surface="parchment"
          compact
          title="Parchment tile"
          tagline="Off-white #f5f5f7 para quebrar dois brancos seguidos."
          primaryAction={{ label: "Explorar" }}
        />
      </section>

      {/* Spacing & radius */}
      <Section id="espaco" title="Espaço & raio" subtitle="Base 8px. Pill para ação. lg (18px) para utility cards.">
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Spacing">
            <div className="space-y-3">
              {SPACING.map((item) => (
                <div key={item.token} className="flex items-center gap-3">
                  <Text variant="caption" tone="muted-80" className="w-16">
                    {item.token}
                  </Text>
                  <div className={`h-3 rounded-ds-pill bg-ds-primary ${item.className}`} />
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Radius">
            <div className="grid grid-cols-3 gap-3">
              {RADII.map((item) => (
                <div key={item.token} className="text-center">
                  <div
                    className={`mx-auto mb-2 size-16 border border-ds-hairline bg-ds-canvas-parchment ${item.className}`}
                  />
                  <Text variant="fine-print" tone="muted-48">
                    {item.token}
                  </Text>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-ds-lg border border-dashed border-ds-hairline p-4">
              <Text variant="caption-strong" className="mb-2 block">
                Elevação
              </Text>
              <div className="mx-auto size-24 rounded-ds-lg bg-ds-canvas shadow-ds-product" />
              <Text variant="fine-print" tone="muted-48" className="mt-3 block text-center">
                shadow-ds-product — só em imagery
              </Text>
            </div>
          </Panel>
        </div>
      </Section>

      {/* Rules */}
      <Section id="regras" title="Do’s & Don’ts" subtitle="Extraído direto do DESIGN.md Apple.">
        <div className="grid gap-ds-lg md:grid-cols-2">
          <Panel title="Do" className="border-ds-primary/30">
            <ul className="space-y-3">
              {[
                "Use só Action Blue para interação.",
                "Body em 17px / 400 / 1.47.",
                "Headlines 600 com tracking negativo.",
                "Press state com scale(0.95).",
                "Sombra só em produto/foto.",
              ].map((item) => (
                <li key={item}>
                  <Text variant="body">✓ {item}</Text>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Don’t" className="border-black/10 bg-ds-canvas-parchment">
            <ul className="space-y-3">
              {[
                "Não invente segundo accent color.",
                "Não ponha sombra em card/botão/texto.",
                "Não use weight 500.",
                "Não arredonde tiles full-bleed.",
                "Não use primary-on-dark em superfície clara.",
              ].map((item) => (
                <li key={item}>
                  <Text variant="body" tone="muted-80">
                    ✕ {item}
                  </Text>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </Section>
    </main>
  );
}

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-40 px-6 py-ds-xxl md:px-20">
      <div className="mx-auto max-w-[1100px]">
        <Text variant="display-md">{title}</Text>
        <Text variant="body" tone="muted-80" className="mt-2 mb-ds-xl max-w-2xl">
          {subtitle}
        </Text>
        {children}
      </div>
    </section>
  );
}

function Panel({
  title,
  children,
  className = "",
  tone = "light",
}: {
  title: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`rounded-ds-lg border p-ds-lg ${
        tone === "dark" ? "border-white/12" : "border-ds-hairline"
      } ${className}`}
    >
      <Text
        variant="caption-strong"
        className={`mb-4 block ${
          tone === "dark" ? "text-white/70" : "text-ds-ink-muted-80"
        }`}
      >
        {title}
      </Text>
      {children}
    </div>
  );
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
