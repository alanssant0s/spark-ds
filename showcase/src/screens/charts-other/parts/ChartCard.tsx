import type { ReactNode } from "react";
import { Card } from "@ds";

type ChartCardProps = {
  title: string;
  /** Ocupa as duas colunas da grade (`col-span-2` do original). */
  wide?: boolean;
  children: ReactNode;
};

/** Cartão de gráfico do Paces: título no cabeçalho e o gráfico no corpo. */
export function ChartCard({ title, wide = false, children }: ChartCardProps) {
  return (
    <div className={wide ? "min-w-0 xl:col-span-2" : "min-w-0"}>
      <Card title={title} className="h-full">
        {children}
      </Card>
    </div>
  );
}
