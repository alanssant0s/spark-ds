import type { ReactNode } from "react";
import { Card } from "@ds";
import { TONE_TEXT } from "./tones";
import type { Tone } from "@/data/ecommerce/types";

export type SummaryRow = {
  label: string;
  value: string;
  /** Cor do valor (ex.: desconto em `danger`). */
  tone?: Tone;
};

export type SummaryCardProps = {
  title: ReactNode;
  /** Selo no cabeçalho (ex.: "03 Items"). */
  badge?: ReactNode;
  /** Conteúdo antes das linhas (lista de itens). */
  top?: ReactNode;
  rows: readonly SummaryRow[];
  totalLabel?: string;
  total: string;
  /** Botões/links abaixo do total. */
  footer?: ReactNode;
  /** Checkout: lista sem margem inferior e total em 18px. */
  compact?: boolean;
};

/** Cartão "Order Summary": linhas rótulo/valor, divisor tracejado e total estimado. */
export function SummaryCard({ title, badge, top, rows, totalLabel = "Estimated total:", total, footer, compact = false }: SummaryCardProps) {
  return (
    <Card title={title} actions={badge}>
      {top}
      <ul className={`list-none p-0 leading-normal ${compact ? "" : "mb-6.5"}`}>
        {rows.map((row, index) => {
          const isLast = index === rows.length - 1;
          return (
            <li key={row.label} className={`flex justify-between ${isLast ? "mb-5 border-b border-ds-hairline pb-5" : "mb-2.5"}`}>
              <span className="text-ds-ink-muted-48">{row.label}</span>
              <span className={row.tone ? TONE_TEXT[row.tone] : "text-ds-ink"}>{row.value}</span>
            </li>
          );
        })}
        <li className={`flex justify-between ${compact ? "items-center" : "mb-2.5"}`}>
          <h6 className="font-ds-secondary text-xs leading-normal font-medium uppercase text-ds-ink-muted-48">{totalLabel}</h6>
          <h5 className={`font-ds-secondary leading-normal font-bold text-ds-ink ${compact ? "text-lg" : "text-sm"}`}>{total}</h5>
        </li>
      </ul>
      {footer}
    </Card>
  );
}
