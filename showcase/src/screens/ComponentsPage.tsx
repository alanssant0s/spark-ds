import { useState, type ReactNode } from "react";
import { CurrencyDollar, ListChecks, Ticket } from "@phosphor-icons/react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Checkbox,
  Chip,
  CommandSearch,
  EmptyState,
  Link,
  ProductTile,
  ProgressBar,
  SearchInput,
  Select,
  Sparkline,
  Spinner,
  StatCard,
  StoreCard,
  Switch,
  Table,
  Text,
  TextArea,
  TextField,
  type ButtonVariant,
  type CommandSearchItem,
  type TextTone,
  type TextVariant,
} from "@innova/design-system";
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
  { id: "botoes", label: "Botões" },
  { id: "forms", label: "Forms" },
  { id: "busca", label: "Busca" },
  { id: "feedback", label: "Feedback" },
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
            Primitives Apple via tokens `ds-*` — forms com Select custom, busca ⌘K, Table
            enriquecida e o restante do sistema.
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

      {/* Buttons */}
      <Section
        id="botoes"
        title="Botões"
        subtitle="Weight 500 · sm 36 · md 40 · lg 50. Raio via tokens do brand (rounded-ds-sm|md|lg)."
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
          </Panel>
          <Panel title="Dark surface" className="bg-ds-surface-tile-1">
            <div className="flex flex-wrap items-center gap-ds-sm">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="icon" aria-label="Ícone">
                ⌕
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

      <Section id="feedback" title="Feedback" subtitle="Alert, EmptyState, Spinner, Badge.">
        <div className="grid gap-ds-lg lg:grid-cols-2">
          <Panel title="Alert">
            <div className="space-y-3">
              <Alert tone="info" title="Info">
                Mensagem informativa mock.
              </Alert>
              <Alert tone="success" title="Sucesso">
                Ação concluída.
              </Alert>
              <Alert tone="error" title="Erro">
                Algo falhou no cliente.
              </Alert>
            </div>
          </Panel>
          <Panel title="Empty & loading">
            <EmptyState title="Sem itens" description="Estado vazio padrão." action={<Button variant="primary">Criar</Button>} />
            <div className="mt-4 flex items-center gap-3">
              <Spinner />
              <Badge tone="primary">Nova</Badge>
              <Badge tone="success">Pago</Badge>
            </div>
          </Panel>
        </div>
      </Section>

      <Section id="data" title="Data display" subtitle="StatCard + Sparkline, Avatar, ProgressBar.">
        <div className="mb-ds-lg grid gap-ds-lg sm:grid-cols-3">
          <StatCard
            label="Registros"
            value="128"
            delta="+12%"
            deltaTone="up"
            icon={<ListChecks size={18} weight="bold" aria-hidden />}
            sparkline={[48, 52, 49, 61, 70, 68, 80, 92]}
          />
          <StatCard
            label="Tickets"
            value="14"
            delta="-3%"
            deltaTone="down"
            icon={<Ticket size={18} weight="bold" aria-hidden />}
            sparkline={[22, 20, 24, 19, 17, 16, 15, 14]}
          />
          <StatCard
            label="MRR"
            value="R$ 8,4k"
            delta="+4,2%"
            deltaTone="up"
            icon={<CurrencyDollar size={18} weight="bold" aria-hidden />}
            sparkline={[5.2, 5.8, 6.1, 6.4, 7.0, 7.4, 7.9, 8.4]}
          />
        </div>
        <div className="mb-ds-lg flex flex-wrap items-center gap-6">
          <Avatar name="Ana Silva" size="lg" />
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
      </Section>

      {/* Cards */}
      <Section id="cards" title="Cards" subtitle="Utility cards: hairline, radius lg (18px), padding 24px. Sem sombra no card.">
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
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-ds-lg border border-ds-hairline p-ds-lg ${className}`}>
      <Text variant="caption-strong" tone="muted-80" className="mb-4 block">
        {title}
      </Text>
      {children}
    </div>
  );
}
