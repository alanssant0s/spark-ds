import type { ChartDefinition } from "@/data/charts-other/types";
import { ApexPanel } from "./ApexPanel";
import { ChartCard } from "./ChartCard";
import { NestedDonutChart } from "./NestedDonutChart";

const PANEL_COLUMN_CLASSES: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
};

/** Cartão de uma definição tipada: painéis Apex, anéis aninhados ou legenda interna. */
export function DefinitionCard({ definition }: { definition: ChartDefinition }) {
  const columns = definition.panelColumns ?? definition.panels.length;
  const panelGridClass = PANEL_COLUMN_CLASSES[columns] ?? PANEL_COLUMN_CLASSES[1];
  const body = definition.nestedDonut ? (
    <NestedDonutChart definition={definition.nestedDonut} />
  ) : (
    <div className={`grid gap-4 ${panelGridClass}`}>
      {definition.panels.map((panel, index) => (
        <ApexPanel key={`${definition.id}-${index}`} panel={panel} height={definition.height} />
      ))}
    </div>
  );

  return (
    <ChartCard title={definition.title} wide={definition.wide}>
      {definition.caption ? (
        <p className="mb-2 text-center font-ds-text text-ds-body font-semibold text-ds-ink-muted-48">
          {definition.caption}
        </p>
      ) : null}
      {definition.darkSurface ? (
        <div className="overflow-hidden rounded-ds-md bg-ds-ink p-3">{body}</div>
      ) : (
        body
      )}
    </ChartCard>
  );
}

/** Mapeia uma lista de definições para cartões, preservando a ordem do original. */
export function DefinitionCards({ definitions }: { definitions: readonly ChartDefinition[] }) {
  return (
    <>
      {definitions.map((definition) => (
        <DefinitionCard key={definition.id} definition={definition} />
      ))}
    </>
  );
}
