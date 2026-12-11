import type { ReactNode } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { CountStat, Tone } from "@/data/ecommerce/types";
import { IconBadge } from "./IconBadge";
import { ToneBadge } from "./ToneBadge";
import { TONE_TEXT } from "./tones";

export type MetricStatCardProps = {
  title: string;
  value: string;
  icon: string;
  tone: Tone;
  /** Selo de variação à direita do valor. */
  delta?: string;
  deltaTone?: Tone;
  footLabel: string;
  footValue: string;
  /** Mostra o ícone de link externo ao lado do título. */
  linked?: boolean;
  /** Ícone sólido (círculo cheio) em vez do fundo suave. */
  solidIcon?: boolean;
  /** Variante dos detalhes do vendedor: sem linha de título reservada, `mt-5 mb-2.5` e rodapé em 14px. */
  plain?: boolean;
};

/** Cartão com título, ícone em círculo, valor, variação e uma linha "• rótulo   valor". */
export function MetricStatCard({ title, value, icon, tone, delta, deltaTone = "success", footLabel, footValue, linked = false, solidIcon = false, plain = false }: MetricStatCardProps) {
  return (
    <Card flush bodyClassName="p-5">
      <div className={`flex items-center justify-between ${plain ? "" : "mb-2 min-h-6"}`}>
        <h5 className="font-ds-secondary text-sm leading-normal font-medium text-ds-ink">{title}</h5>
        {linked ? <Icon name="tabler:external-link" className="text-lg text-ds-ink-muted-48" /> : null}
      </div>
      <div className={`flex items-center gap-2.5 ${plain ? "mt-5 mb-2.5" : "my-5"}`}>
        <IconBadge icon={icon} tone={tone} variant={solidIcon ? "solid" : "soft"} iconClassName="size-5.5" />
        <h3 className="font-ds-secondary text-xl leading-normal font-medium text-ds-ink">{value}</h3>
        {delta ? <ToneBadge tone={deltaTone} size="md" className="ml-auto shrink-0">{delta}</ToneBadge> : null}
      </div>
      <div className={`flex items-center justify-between ${plain ? "text-sm leading-normal" : ""}`}>
        <div className="flex items-center gap-1">
          <Icon name="tabler:circle-filled" className={TONE_TEXT[tone]} />
          <span className="text-sm text-ds-ink-muted-48">{footLabel}</span>
        </div>
        <span className="font-semibold text-ds-ink">{footValue}</span>
      </div>
    </Card>
  );
}

export type CountStatCardProps = {
  stat: CountStat;
  /** Posição do ícone: à direita do valor (pedidos) ou à esquerda (reembolsos). */
  iconPosition?: "start" | "end";
  /** Rótulo em caixa alta (pedidos) ou com a capitalização original (reembolsos). */
  uppercaseLabel?: boolean;
};

/** Cartão de contagem: valor + ícone cheio, rótulo e selo de variação. */
export function CountStatCard({ stat, iconPosition = "end", uppercaseLabel = true }: CountStatCardProps) {
  const icon = <IconBadge icon={stat.icon} tone={stat.iconTone} iconClassName="size-5.5" />;
  return (
    <Card flush bodyClassName="p-5">
      <div className={`mb-5 flex w-full items-center ${iconPosition === "end" ? "justify-between gap-3" : "gap-2.5"}`}>
        {iconPosition === "start" ? icon : null}
        <h3 className="font-ds-secondary text-xl leading-normal font-medium text-ds-ink">{stat.value}</h3>
        {iconPosition === "end" ? icon : null}
      </div>
      <div className="flex items-center justify-between">
        <span className={uppercaseLabel ? "text-xs font-bold uppercase" : "text-sm"}>{stat.label}</span>
        <ToneBadge tone={stat.deltaTone} className="ms-auto">{stat.delta}</ToneBadge>
      </div>
    </Card>
  );
}

/** Grade de cinco indicadores (md: 2 colunas, lg: 5). */
export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="mb-1.25 grid grid-cols-1 gap-1.25 md:grid-cols-2 lg:grid-cols-5">{children}</div>;
}
