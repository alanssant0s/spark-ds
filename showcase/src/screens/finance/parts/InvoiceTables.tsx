import type { InvoiceLineItem } from "@/data/finance/invoice-detail";
import { formatMoney } from "./format";

/** Células do Paces: 12px/10px, com 18px nas pontas da linha. */
const CELL_CLASS = "px-2.5 py-3 first:pl-4.5 last:pr-4.5";
const BORDER_CLASS = "border border-ds-hairline";

const ITEM_NUMBER_PAD = 2;

export type InvoiceLinesTableProps = {
  lines: readonly InvoiceLineItem[];
};

/** Tabela de itens da fatura (`table-bordered`): grade completa, cabeçalho 13px/700 maiúsculo, valores centralizados. */
export function InvoiceLinesTable({ lines }: InvoiceLinesTableProps) {
  const headClass = `${BORDER_CLASS} p-2 font-ds-text text-[13px] leading-normal font-bold uppercase first:pl-4.5 last:pr-4.5`;
  return (
    <table className="w-full border-collapse text-center align-middle font-ds-text text-ds-caption">
      <thead>
        <tr className="bg-ds-surface-pearl/25">
          <th className={`${headClass} w-12 text-center`}>#</th>
          <th className={`${headClass} text-left`}>Product Details</th>
          <th className={`${headClass} text-center`}>Qty</th>
          <th className={`${headClass} text-center`}>Unit Price</th>
          <th className={`${headClass} text-right`}>Total</th>
        </tr>
      </thead>
      <tbody>
        {lines.map((line, index) => (
          <tr key={line.title}>
            <td className={`${BORDER_CLASS} ${CELL_CLASS}`}>{String(index + 1).padStart(ITEM_NUMBER_PAD, "0")}</td>
            <td className={`${BORDER_CLASS} ${CELL_CLASS} text-left`}>
              <strong className="block font-medium">{line.title}</strong>
              <div className="text-[11px] leading-normal text-ds-ink-muted-48">{line.subtitle}</div>
            </td>
            <td className={`${BORDER_CLASS} ${CELL_CLASS}`}>{line.quantity}</td>
            <td className={`${BORDER_CLASS} ${CELL_CLASS}`}>{formatMoney(line.unitPrice)}</td>
            <td className={`${BORDER_CLASS} ${CELL_CLASS} text-right`}>{formatMoney(line.quantity * line.unitPrice)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export type InvoiceTotalRow = {
  label: string;
  value: string;
  /** Valor em vermelho (desconto). */
  danger?: boolean;
  /** Linha final: borda no topo e rótulo em peso normal. */
  last?: boolean;
};

/** Totais (`table-borderless text-end`): rótulo e valor alinhados à direita. */
export function InvoiceTotalsTable({ rows }: { rows: readonly InvoiceTotalRow[] }) {
  return (
    <table className="w-full border-collapse text-right font-ds-text text-ds-caption">
      <tbody>
        {rows.map((row) => {
          const border = row.last ? "border-t border-ds-hairline" : "";
          return (
            <tr key={row.label}>
              <td className={`${CELL_CLASS} ${border} ${row.last ? "" : "font-medium"}`}>{row.label}</td>
              <td className={`${CELL_CLASS} ${border} ${row.danger ? "px-2.25! text-ds-danger last:pr-2.25!" : ""}`}>{row.value}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
