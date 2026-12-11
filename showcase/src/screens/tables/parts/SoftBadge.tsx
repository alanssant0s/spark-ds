import type { StatusTone } from "@/data/tables/staticProducts";

export type SoftBadgeTone = StatusTone | "danger";

const toneClass: Record<SoftBadgeTone, string> = {
  success: "bg-ds-success/15 text-ds-success",
  warning: "bg-ds-warning/15 text-ds-warning",
  info: "bg-ds-info/15 text-ds-info",
  danger: "bg-ds-danger/15 text-ds-danger",
};

export interface SoftBadgeProps {
  tone: SoftBadgeTone;
  children: string;
}

/**
 * Selo de status com fundo a 10% da cor (`badge-label`). Local porque o `Badge` do DS
 * é mais alto que o do tema dentro de células de tabela.
 */
export function SoftBadge({ tone, children }: SoftBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-ds-xs px-[5.25px] py-[1.575px] font-ds-text text-[10.5px] leading-[15.75px] font-semibold whitespace-nowrap ${toneClass[tone]}`}
    >
      {children}
    </span>
  );
}
