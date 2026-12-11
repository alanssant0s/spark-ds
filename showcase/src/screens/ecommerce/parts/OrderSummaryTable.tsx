import type { ReactNode } from "react";
import type { OrderLine } from "@/data/ecommerce/orders";
import type { Tone } from "@/data/ecommerce/types";
import { formatUsd } from "../lib/format";
import { ProductCell } from "./cells";
import { TONE_TEXT } from "./tones";
import { productImageSrc } from "@/data/ecommerce/images";

export type SummaryTotal = { label: string; value: string; tone?: Tone };

type OrderSummaryTableProps = {
  lines: OrderLine[];
  totals: SummaryTotal[];
  grandTotal: string;
};

const CELL_CLASS = "px-2.5 py-3 first:ps-4.5 last:pe-4.5";
const HEAD_CLASS = "p-2 text-[11px] leading-normal font-bold uppercase text-ds-ink first:ps-4.5 last:pe-4.5";
const LABEL_CLASS = "px-4 py-3 text-end font-medium text-ds-ink";

function Th({ children, end = false }: { children: ReactNode; end?: boolean }) {
  return <th className={`${HEAD_CLASS} ${end ? "text-end" : "text-start"}`}>{children}</th>;
}

/** Tabela "Order Summary" do Spark: linhas de produto, subtotais e total geral na mesma tabela bordada. */
export function OrderSummaryTable({ lines, totals, grandTotal }: OrderSummaryTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-ds-hairline text-sm leading-normal text-ds-ink">
        <thead className="bg-ds-canvas-parchment/25">
          <tr>
            <Th>Product</Th>
            <Th>Price</Th>
            <Th>QTY</Th>
            <Th end>Total</Th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.id} className="border-t border-ds-hairline">
              <td className={CELL_CLASS}>
                <ProductCell name={line.name} image={productImageSrc("order-details", line.name)} caption={`by: ${line.seller}`} />
              </td>
              <td className={CELL_CLASS}>{formatUsd(line.price)}</td>
              <td className={CELL_CLASS}>{line.quantity}</td>
              <td className={`${CELL_CLASS} text-end font-medium`}>{formatUsd(line.price * line.quantity)}</td>
            </tr>
          ))}
          {totals.map((row, index) => (
            <tr key={row.label} className={index === 0 ? "border-t border-ds-hairline" : undefined}>
              <td colSpan={3} className={LABEL_CLASS}>
                {row.label}
              </td>
              <td className={`${CELL_CLASS} text-end ${row.tone ? `${TONE_TEXT[row.tone]} font-semibold` : ""}`}>{row.value}</td>
            </tr>
          ))}
          <tr className="border-t border-ds-hairline font-bold">
            <td colSpan={3} className={`${CELL_CLASS} text-end uppercase`}>
              Grand Total
            </td>
            <td className={`${CELL_CLASS} bg-ds-canvas-parchment text-end`}>{grandTotal}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
