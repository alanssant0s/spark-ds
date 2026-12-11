import type { Tone } from "./types";

export type KpiTrend = "up" | "down" | "clock" | "dollar";

/** Cartão de indicador (`Deals` com barra de progresso; `Campaign`, `Proposals` e `Estimations` sem). */
export type KpiSummary = {
  id: string;
  /** Valor principal; `unit` aparece menor ao lado (ex.: "days"). */
  value: string;
  unit?: string;
  /** Texto à direita do valor (variação ou rótulo) e o ícone que o acompanha. */
  change: string;
  trend: KpiTrend;
  label: string;
  /** Cor da barra de progresso. */
  tone: Tone;
  /** Cor do ícone ao lado da variação (o texto da variação usa a cor padrão). */
  iconTone: Tone;
  /** Preenchimento da barra, 0 a 100; ausente quando o cartão não tem barra. */
  progress?: number;
};

export const DEAL_KPIS: KpiSummary[] = [
  { id: "total", value: "1,230", change: "9.85%", trend: "up", label: "Total deals created", tone: "primary", iconTone: "success", progress: 9.85 },
  { id: "won", value: "860", change: "5.20%", trend: "up", label: "Deals won", tone: "success", iconTone: "success", progress: 5.2 },
  { id: "lost", value: "270", change: "2.45%", trend: "down", label: "Deals lost", tone: "danger", iconTone: "success", progress: 2.45 },
  { id: "top", value: "$220,000", change: "Top value", trend: "dollar", label: "Highest deal closed", tone: "warning", iconTone: "success", progress: 100 },
  { id: "close", value: "15", unit: "days", change: "+1.1%", trend: "clock", label: "Avg. close time", tone: "secondary", iconTone: "warning", progress: 5.1 },
];

export const CAMPAIGN_KPIS: KpiSummary[] = [
  { id: "total", value: "11", change: "+22.2%", trend: "up", label: "Total campaigns launched", tone: "primary", iconTone: "success" },
  { id: "success", value: "4", change: "+36.3%", trend: "up", label: "Successful campaigns", tone: "success", iconTone: "success" },
  { id: "failed", value: "2", change: "-18.1%", trend: "down", label: "Failed campaigns", tone: "danger", iconTone: "danger" },
  { id: "top", value: "$85,000", change: "Top spend", trend: "dollar", label: "Highest campaign budget", tone: "warning", iconTone: "warning" },
  { id: "duration", value: "5.7", unit: "days", change: "+1.4%", trend: "clock", label: "Avg. campaign duration", tone: "secondary", iconTone: "warning" },
];

export const PROPOSAL_KPIS: KpiSummary[] = [
  { id: "total", value: "38", change: "+12.4%", trend: "up", label: "Total proposals submitted", tone: "primary", iconTone: "success" },
  { id: "approved", value: "19", change: "+9.8%", trend: "up", label: "Approved proposals", tone: "success", iconTone: "success" },
  { id: "declined", value: "7", change: "-4.2%", trend: "down", label: "Declined proposals", tone: "danger", iconTone: "danger" },
  { id: "top", value: "$112,000", change: "Top value", trend: "dollar", label: "Highest proposal value", tone: "warning", iconTone: "primary" },
  { id: "review", value: "3.2", unit: "days", change: "+0.8%", trend: "clock", label: "Avg. review time", tone: "secondary", iconTone: "warning" },
];

export const ESTIMATION_KPIS: KpiSummary[] = [
  { id: "total", value: "52", change: "+15.7%", trend: "up", label: "Total estimations created", tone: "primary", iconTone: "success" },
  { id: "approved", value: "24", change: "+10.2%", trend: "up", label: "Approved estimations", tone: "success", iconTone: "success" },
  { id: "declined", value: "8", change: "-3.9%", trend: "down", label: "Declined estimations", tone: "danger", iconTone: "danger" },
  { id: "top", value: "$138,500", change: "Top value", trend: "dollar", label: "Highest estimation value", tone: "warning", iconTone: "success" },
  { id: "review", value: "2.8", unit: "days", change: "+1.1%", trend: "clock", label: "Avg. review time", tone: "secondary", iconTone: "warning" },
];

/** Contadores do topo de `apps-crm-leads`. */
export type LeadCounter = { label: string; value: string; tone: Tone };

export const LEAD_COUNTERS: LeadCounter[] = [
  { label: "New", value: "547", tone: "neutral" },
  { label: "Contacted", value: "469.20 k", tone: "neutral" },
  { label: "Qualified", value: "105", tone: "neutral" },
  { label: "Proposal Sent", value: "2.84 k", tone: "neutral" },
  { label: "Customers", value: "4.98 k", tone: "success" },
  { label: "Lost Leads", value: "2.05 k", tone: "danger" },
];
