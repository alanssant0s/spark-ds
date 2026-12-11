import type { ReactNode } from "react";

/**
 * `<strong>` do Paces: peso 600 (o reset do Tailwind usa `bolder` = 700).
 * Pedido ao DS: aplicar `strong { font-weight: 600 }` na marca `paces`.
 */
export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold">{children}</strong>;
}
