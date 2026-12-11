import { formatDate, formatTime } from "./format";

/** Data na linha de cima e hora pequena e apagada ao lado (`02 Oct, 2025 09:45 AM`). */
export function DateTimeCell({ iso }: { iso: string }) {
  return (
    <>
      {formatDate(iso, "dd MMM, yyyy")} <small className="font-ds-text text-[11px] text-ds-ink-muted-48">{formatTime(iso)}</small>
    </>
  );
}

/** Cor de título forte do Paces (`text-default-900`, #313a46); `surface-tile-3` resolve para o mesmo tom (ver Pedidos ao DS). */
export const STRONG_INK_CLASS = "text-ds-surface-tile-3";

/** Texto em destaque (IDs e títulos principais das linhas): semibold em Nunito (padrão) ou Google Sans. */
export function StrongText({ children, family = "text" }: { children: string; family?: "secondary" | "text" }) {
  return <span className={family === "secondary" ? "font-ds-secondary font-semibold" : "font-ds-text font-semibold"}>{children}</span>;
}

/** Título forte com descrição apagada logo abaixo (cupons, descontos). */
export function TitleCell({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <span className="block">
      <span className="block font-ds-secondary font-medium">{title}</span>
      <small className="block font-ds-text text-[11.9px] leading-normal text-ds-ink-muted-48">{subtitle}</small>
    </span>
  );
}
