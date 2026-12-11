import { useState } from "react";
import { Card } from "@ds";
import { SESSION_METRICS, type SessionMetricId } from "@/data/dashboards/analytics";
import { SESSIONS_OVERVIEW_HEIGHT, SESSION_BUILDERS } from "../../charts/analyticsCharts";
import { cn } from "@ds/lib/cn";
import { DeltaText } from "../DeltaText";
import { ExportImportActions } from "../ExportImportActions";
import { IconCircle } from "../IconCircle";
import { PacesChart } from "../PacesChart";

/** "Sessions Overview": quatro métricas que funcionam como abas do gráfico de área. */
export function SessionsOverviewCard() {
  const [activeId, setActiveId] = useState<SessionMetricId>("session-users");
  const active = SESSION_METRICS.find((metric) => metric.id === activeId) ?? SESSION_METRICS[0];

  return (
    <Card
      className="h-full"
      title={
        <>
          Sessions Overview <span className="text-ds-caption font-normal text-ds-ink-muted-48">(609.5k Sessions)</span>
        </>
      }
      actions={<ExportImportActions />}
      flush
    >
      <div role="tablist" className="grid grid-cols-1 border-b border-ds-hairline md:grid-cols-4">
        {SESSION_METRICS.map((metric) => {
          const selected = metric.id === activeId;
          return (
            <button
              key={metric.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(metric.id)}
              className={cn(
                "-mb-px flex cursor-pointer appearance-none items-center justify-center gap-2.5 border-0 border-b-2 bg-transparent px-4 py-5 text-start",
                "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ds-primary",
                selected ? "border-ds-primary" : "border-transparent",
              )}
            >
              <IconCircle icon={metric.icon} tone="info" />
              <span className="flex flex-col font-ds-text">
                <span className="font-medium text-ds-ink-muted-48">{metric.label}</span>
                <span className="block text-lg leading-normal font-semibold text-ds-ink">
                  {metric.value}
                  <DeltaText direction={metric.delta.direction} value={metric.delta.value} className="ms-2.5 text-sm leading-normal" />
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="p-5">
        <PacesChart
          key={active.id}
          type="area"
          series={[
            { name: "Visitors", data: active.visitors },
            { name: "Page Views", data: active.pageViews },
          ]}
          height={SESSIONS_OVERVIEW_HEIGHT}
          build={SESSION_BUILDERS[active.id]}
        />
      </div>
    </Card>
  );
}

