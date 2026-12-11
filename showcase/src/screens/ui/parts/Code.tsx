import type { ReactNode } from "react";

/** Trecho de código inline (`<code>` do Spark: rosa, fonte mono, herda o tamanho do texto). */
export function Code({ children }: { children: ReactNode }) {
  return <code className="font-mono text-rose-400">{children}</code>;
}
