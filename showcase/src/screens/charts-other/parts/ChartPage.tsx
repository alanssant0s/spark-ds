import type { ReactNode } from "react";
import type { ChartDefinition } from "@/data/charts-other/types";
import { ChartGrid, type ChartGridLayout } from "./ChartGrid";
import { DefinitionCards } from "./DefinitionCard";

type ChartPageProps = {
  definitions: readonly ChartDefinition[];
  layout?: ChartGridLayout;
  /** Cartões extras depois das definições (ex.: o gráfico com seletor de ano). */
  children?: ReactNode;
};

/** Corpo padrão de uma página de gráficos: grade de cartões a partir de definições tipadas. */
export function ChartPage({ definitions, layout, children }: ChartPageProps) {
  return (
    <ChartGrid layout={layout}>
      <DefinitionCards definitions={definitions} />
      {children}
    </ChartGrid>
  );
}
