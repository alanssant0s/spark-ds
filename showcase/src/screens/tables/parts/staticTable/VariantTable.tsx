import { cn } from "@ds/lib/cn";
import type { ProductVariant } from "@/data/tables/staticProducts";

const HEAD_CELL = "px-2.5 py-3 text-left align-middle font-ds-text text-ds-caption font-bold text-ds-body first:pl-4.5 last:pr-4.5";
const BODY_CELL = "p-2 text-left align-middle font-ds-text text-ds-body text-ds-body first:pl-4.5 last:pr-4.5";

export interface VariantTableProps {
  variants: readonly ProductVariant[];
}

/** Tabela interna do exemplo "Nesting": variantes de um produto. */
export function VariantTable({ variants }: VariantTableProps) {
  const lastIndex = variants.length - 1;
  return (
    <table className="w-full border-collapse align-bottom">
      <thead>
        <tr className="border-b border-ds-surface-pearl">
          {["Variant", "Color", "SKU", "Stock"].map((label) => (
            <th key={label} scope="col" className={HEAD_CELL}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {variants.map((item, index) => (
          <tr key={item.sku} className={cn(index !== lastIndex && "border-b border-ds-surface-pearl")}>
            <td className={cn(BODY_CELL, "font-medium")}>{item.variant}</td>
            <td className={BODY_CELL}>{item.color}</td>
            <td className={BODY_CELL}>{item.sku}</td>
            <td className={BODY_CELL}>{item.stock}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
