import { Card } from "@ds";
import { TRAFFIC_SOURCES } from "@/data/dashboards/analytics";
import { BrandIcon } from "../BrandIcon";
import { CardMenu } from "../CardMenu";
import { InfoHint } from "../InfoHint";
import { TINT_10, TINT_20 } from "../tones";
import { cn } from "@ds/lib/cn";

const MENU_ITEMS = [
  { id: "report", label: "View Detailed Report" },
  { id: "export", label: "Export Traffic Data" },
  { id: "filter", label: "Filter by Source" },
  { id: "remove", label: "Remove Widget", danger: true },
];

export function TopTrafficSourcesCard() {
  return (
    <Card
      className="h-full"
      title={
        <span className="inline-flex items-center gap-2">
          Top Traffic Sources <InfoHint text="Shows which channels drive the most traffic." />
        </span>
      }
      actions={<CardMenu items={MENU_ITEMS} />}
    >
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
        {TRAFFIC_SOURCES.map((source) => (
          <li key={source.id} className={cn("relative h-10 w-full overflow-hidden", TINT_10[source.tone])}>
            <div aria-hidden className={cn("absolute inset-y-0 start-0", TINT_20[source.tone])} style={{ width: `${source.share}%` }} />
            <div className="absolute inset-0 flex items-center justify-between px-3.75">
              <span className="flex items-center font-ds-text text-ds-card-title font-semibold text-ds-ink">
                <BrandIcon name={source.brand} />
                {source.label}
              </span>
              <span className="font-ds-text text-ds-caption font-semibold text-ds-ink-muted-48">{source.visits}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
