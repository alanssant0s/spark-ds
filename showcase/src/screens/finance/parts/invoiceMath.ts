export type EditableLineItem = {
  id: number;
  description: string;
  /** Texto dos campos numéricos (permite digitar valores parciais). */
  quantity: string;
  unitPrice: string;
};

export type InvoiceTotals = {
  subtotal: number;
  tax: number;
  total: number;
};

const PERCENT_BASE = 100;

/** Converte o texto de um campo numérico; vazio ou inválido vale zero. */
export function parseNumber(text: string): number {
  const value = Number(text);
  return Number.isFinite(value) ? value : 0;
}

export function lineAmount(item: Pick<EditableLineItem, "quantity" | "unitPrice">): number {
  return parseNumber(item.quantity) * parseNumber(item.unitPrice);
}

/** Subtotal, imposto (% do subtotal) e total (subtotal + imposto − desconto, nunca negativo). */
export function computeTotals(items: EditableLineItem[], taxPercent: string, discount: string): InvoiceTotals {
  const subtotal = items.reduce((sum, item) => sum + lineAmount(item), 0);
  const tax = (subtotal * parseNumber(taxPercent)) / PERCENT_BASE;
  const total = Math.max(0, subtotal + tax - parseNumber(discount));
  return { subtotal, tax, total };
}
