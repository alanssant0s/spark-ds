import { Card } from "@ds";
import { LEAD_SOURCES, MOST_LEADS_SERIES } from "@/data/dashboards/crm";
import { MOST_LEADS_HEIGHT, buildMostLeadsDonut } from "../../charts/crmCharts";
import { ExportImportActions } from "../ExportImportActions";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import { TEXT_TONE } from "../tones";
import { SparkChart } from "../SparkChart";

/** "Lead Source": donut com total e lista 2x2 de canais com variação. */
export function LeadSourceCard() {
  return (
    <Card className="h-full" title="Lead Source" actions={<ExportImportActions />}>
      <SparkChart type="donut" series={MOST_LEADS_SERIES} height={MOST_LEADS_HEIGHT} build={buildMostLeadsDonut} />
      <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-x-5 p-0 md:grid-flow-col md:grid-cols-2 md:grid-rows-2">
        {LEAD_SOURCES.map((source) => {
          const up = source.delta.direction === "up";
          return (
            <li key={source.id} className="flex items-center justify-between p-1.25">
              <div>
                <Icon name={source.icon} className={cn("me-1.25 inline-block align-middle text-base", TEXT_TONE[source.tone])} />
                <span className="align-middle font-semibold">{source.label}</span>
              </div>
              <span className="font-semibold text-ds-ink-muted-48">
                <Icon name={up ? "tabler:chevron-up" : "tabler:chevron-down"} className={cn("inline-block align-middle", up ? "text-ds-success" : "text-ds-danger")} />{" "}
                {source.delta.value}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
