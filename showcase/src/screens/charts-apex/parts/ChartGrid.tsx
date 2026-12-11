import { Fragment, type ReactNode } from "react";
import { Card } from "@ds";
import type { ChartSpec } from "@/data/charts-apex/types";
import { ChartView } from "./ChartView";

/** Um cartão da grade: título igual ao original e conteúdo livre. */
export type GridItem = {
  id: string;
  title: string;
  content: ReactNode;
};

/** Cartão que monta o próprio cabeçalho (ex.: o seletor do gráfico dinâmico). */
export type CustomGridItem = {
  id: string;
  card: ReactNode;
};

export type GridEntry = GridItem | CustomGridItem;

/** Cartão padrão: um único gráfico do `spec`. */
export function chartItem(spec: ChartSpec): GridItem {
  return { id: spec.id, title: spec.title, content: <ChartView spec={spec} /> };
}

/** Procura o `spec` pelo id; falha alto se a página e os dados divergirem. */
export function pickSpec(specs: readonly ChartSpec[], id: string): ChartSpec {
  const spec = specs.find((candidate) => candidate.id === id);
  if (!spec) throw new Error(`Gráfico "${id}" não existe nos dados da página.`);
  return spec;
}

export type ChartGridProps = {
  items: readonly GridEntry[];
};

/** Grade de cartões de gráfico: 1 coluna, 2 a partir de `xl`, como no Paces. */
export function ChartGrid({ items }: ChartGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {items.map((item) =>
        "card" in item ? (
          <Fragment key={item.id}>{item.card}</Fragment>
        ) : (
          <Card key={item.id} title={item.title}>
            {item.content}
          </Card>
        ),
      )}
    </div>
  );
}
