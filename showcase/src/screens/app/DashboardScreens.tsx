import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChartLineUp,
  ClockCountdown,
  Lightning,
  Pulse,
  Target,
  TrendUp,
  UsersThree,
  WarningCircle,
} from "@phosphor-icons/react";
import {
  Badge,
  Button,
  ContentCard,
  ProgressBar,
  Sparkline,
  StatCard,
  SurfaceHero,
  Table,
  Text,
  type TableColumn,
} from "@innova/design-system";
import type { Navigate } from "../../navigation/types";

type Props = { onNavigate: Navigate };

const FUNNEL = [
  { label: "Visitantes", value: 12480, pct: 100 },
  { label: "Sessões", value: 8320, pct: 67 },
  { label: "Leads", value: 2140, pct: 17 },
  { label: "Trials", value: 640, pct: 5 },
  { label: "Pagantes", value: 186, pct: 1.5 },
];

const CHANNELS = [
  {
    id: "organic",
    name: "Orgânico",
    share: "38%",
    delta: "+6,2%",
    tone: "up" as const,
    spark: [22, 28, 26, 34, 40, 44, 48],
  },
  {
    id: "paid",
    name: "Pago",
    share: "29%",
    delta: "-2,1%",
    tone: "down" as const,
    spark: [40, 38, 36, 34, 32, 30, 29],
  },
  {
    id: "referral",
    name: "Referral",
    share: "18%",
    delta: "+1,4%",
    tone: "up" as const,
    spark: [12, 14, 15, 16, 17, 17, 18],
  },
  {
    id: "direct",
    name: "Direto",
    share: "15%",
    delta: "0%",
    tone: "neutral" as const,
    spark: [15, 14, 15, 16, 15, 15, 15],
  },
];

const OPS_QUEUE = [
  { id: "ops-1", title: "SLA · tickets P1", owner: "Suporte", age: "12 min", risk: "alto" },
  { id: "ops-2", title: "Deploy staging", owner: "Platform", age: "34 min", risk: "médio" },
  { id: "ops-3", title: "Onboarding · 4 seats", owner: "CS", age: "1 h", risk: "baixo" },
  { id: "ops-4", title: "Fatura INV-2048", owner: "Finance", age: "2 h", risk: "médio" },
];

const MONTH_BARS = [
  { label: "Jan", value: 42 },
  { label: "Fev", value: 48 },
  { label: "Mar", value: 55 },
  { label: "Abr", value: 51 },
  { label: "Mai", value: 63 },
  { label: "Jun", value: 71 },
  { label: "Jul", value: 68 },
  { label: "Ago", value: 76 },
];

export function AnalyticsDashboardPage({ onNavigate }: Props) {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

  return (
    <div className="space-y-6">
      <SurfaceHero
        eyebrow="Analytics · mock"
        title="Crescimento e funil"
        description="KPIs de aquisição, canais e conversão — densidade para produto SaaS."
        actions={
          <>
            {(["7d", "30d", "90d"] as const).map((id) => (
              <Button
                key={id}
                variant={period === id ? "primary" : "pearl"}
                size="sm"
                onClick={() => setPeriod(id)}
              >
                {id}
              </Button>
            ))}
            <Button variant="secondary" size="sm" onClick={() => onNavigate("dashboard")}>
              Home
            </Button>
          </>
        }
      />

      <div className="ds-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Receita (MRR)"
          value="R$ 128k"
          delta="+8,4%"
          deltaTone="up"
          hint={`vs período · ${period}`}
          icon={<TrendUp size={18} weight="bold" aria-hidden />}
          sparkline={[92, 96, 98, 104, 110, 118, 122, 128]}
        />
        <StatCard
          label="Novos trials"
          value="640"
          delta="+12%"
          deltaTone="up"
          hint="ativados"
          icon={<Lightning size={18} weight="bold" aria-hidden />}
          sparkline={[420, 460, 480, 510, 540, 580, 610, 640]}
        />
        <StatCard
          label="Churn"
          value="2,1%"
          delta="-0,3 pp"
          deltaTone="up"
          hint="melhor"
          icon={<ArrowDownRight size={18} weight="bold" aria-hidden />}
          sparkline={[3.1, 2.9, 2.8, 2.6, 2.5, 2.4, 2.2, 2.1]}
        />
        <StatCard
          label="NPS"
          value="54"
          delta="+3"
          deltaTone="up"
          hint="últimos 90 dias"
          icon={<Pulse size={18} weight="bold" aria-hidden />}
          sparkline={[44, 46, 48, 49, 50, 51, 52, 54]}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="ds-panel rounded-ds-lg p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <Text variant="tagline">Receita mensal</Text>
              <Text variant="caption" tone="muted-80" className="mt-1 block">
                Barras mock · sem lib de charts
              </Text>
            </div>
            <Badge tone="primary">{period}</Badge>
          </div>
          <div className="flex h-48 items-end gap-2">
            {MONTH_BARS.map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-40 w-full items-end rounded-ds-md bg-ds-canvas-parchment/80 px-1">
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
            Funil de conversão
          </Text>
          <ul className="space-y-3">
            {FUNNEL.map((step) => (
              <li key={step.label}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <Text variant="caption-strong">{step.label}</Text>
                  <Text variant="fine-print" tone="muted-48">
                    {step.value.toLocaleString("pt-BR")} · {step.pct}%
                  </Text>
                </div>
                <ProgressBar value={step.pct} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <Text variant="tagline">Canais</Text>
          <Text variant="caption" tone="muted-80">
            Share · tendência
          </Text>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CHANNELS.map((channel) => (
            <ContentCard
              key={channel.id}
              eyebrow="Canal"
              title={channel.name}
              description={`Share ${channel.share} do tráfego no período.`}
              indicator={
                <Badge
                  tone={
                    channel.tone === "up"
                      ? "success"
                      : channel.tone === "down"
                        ? "danger"
                        : "neutral"
                  }
                  size="dense"
                >
                  {channel.delta}
                </Badge>
              }
              meta={<Sparkline values={channel.spark} tone={channel.tone === "down" ? "danger" : "success"} />}
              footer={
                <Text variant="fine-print" tone="muted-48">
                  Clique no card no produto real
                </Text>
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function OpsDashboardPage({ onNavigate }: Props) {
  const [filter, setFilter] = useState<"all" | "alto" | "médio" | "baixo">("all");

  const rows = useMemo(
    () => OPS_QUEUE.filter((item) => filter === "all" || item.risk === filter),
    [filter],
  );

  const columns: TableColumn<(typeof OPS_QUEUE)[number]>[] = [
    {
      key: "title",
      header: "Fila",
      primary: true,
      render: (row) => (
        <div>
          <Text variant="caption-strong" className="block">
            {row.title}
          </Text>
          <Text variant="fine-print" tone="muted-48" className="mt-0.5 block">
            {row.owner}
          </Text>
        </div>
      ),
    },
    {
      key: "age",
      header: "Idade",
      render: (row) => (
        <Text variant="caption" tone="muted-80">
          {row.age}
        </Text>
      ),
    },
    {
      key: "risk",
      header: "Risco",
      render: (row) => (
        <Badge
          size="dense"
          tone={row.risk === "alto" ? "danger" : row.risk === "médio" ? "warning" : "success"}
        >
          {row.risk}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <SurfaceHero
        live
        liveLabel="Turno ativo"
        eyebrow="Operações · mock"
        title="Sala de operação"
        description="Indicadores compactos, fila de risco e metas do turno."
        actions={
          <>
            <Button variant="pearl" size="sm" onClick={() => onNavigate("tickets-queue")}>
              Tickets
            </Button>
            <Button variant="primary" size="sm" onClick={() => onNavigate("analytics")}>
              Analytics
              <ArrowUpRight size={14} className="ml-1 inline" aria-hidden />
            </Button>
          </>
        }
      />

      <div className="ds-stagger grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          density="compact"
          label="Abertos agora"
          value="23"
          delta="+4"
          deltaTone="down"
          selected={filter === "all"}
          onClick={() => setFilter("all")}
          icon={<ClockCountdown size={16} weight="bold" aria-hidden />}
        />
        <StatCard
          density="compact"
          label="Risco alto"
          value="5"
          delta="P1"
          deltaTone="down"
          selected={filter === "alto"}
          onClick={() => setFilter("alto")}
          icon={<WarningCircle size={16} weight="bold" aria-hidden />}
        />
        <StatCard
          density="compact"
          label="SLA no prazo"
          value="91%"
          delta="+2 pp"
          deltaTone="up"
          selected={filter === "baixo"}
          onClick={() => setFilter("baixo")}
          icon={<Target size={16} weight="bold" aria-hidden />}
        />
        <StatCard
          density="compact"
          label="Equipe no turno"
          value="11"
          delta="3 offline"
          deltaTone="neutral"
          selected={filter === "médio"}
          onClick={() => setFilter("médio")}
          icon={<UsersThree size={16} weight="bold" aria-hidden />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="ds-panel rounded-ds-lg p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <Text variant="tagline">Fila operacional</Text>
            <Badge tone="neutral" size="dense">
              {rows.length} itens
            </Badge>
          </div>
          <Table
            appearance="flush"
            density="dense"
            footerLabel={false}
            columns={columns}
            rows={rows}
            rowKey={(row) => row.id}
          />
        </section>

        <div className="grid gap-4">
          <ContentCard
            tone="pearl"
            eyebrow="Meta do turno"
            title="Resolver 18 P2"
            description="Progresso do turno atual · reset à meia-noite."
            indicator={<Badge tone="primary">12 / 18</Badge>}
            meta={<ProgressBar value={67} label="Concluídos" />}
            footer={
              <Text variant="fine-print" tone="muted-48">
                Restam 6 · ETA 3h
              </Text>
            }
          />
          <ContentCard
            tone="dark"
            eyebrow="Alerta"
            title="Latência API ↑"
            description="p95 passou de 420ms para 780ms nos últimos 20 min."
            indicator={<Badge tone="warning" size="dense">live</Badge>}
            meta={
              <Sparkline
                values={[320, 340, 360, 410, 520, 640, 780]}
                tone="danger"
                className="opacity-90"
              />
            }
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
              <Button variant="secondary" size="sm" onClick={() => onNavigate("billing")}>
                Upgrade
              </Button>
            }
          />
        </div>
      </div>
    </div>
  );
}
