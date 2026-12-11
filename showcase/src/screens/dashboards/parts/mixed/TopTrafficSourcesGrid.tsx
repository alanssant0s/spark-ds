import { Card } from "@ds";
import { TRAFFIC_BRANDS, TRAFFIC_MENU } from "@/data/dashboards/widgetsMixed";
import { BrandIcon } from "../BrandIcon";
import { CardMenu } from "../CardMenu";
import { InfoHint } from "../InfoHint";
import { TINT_10, TINT_20 } from "../tones";

/** "Top Traffic Sources": mosaico de redes com barra de participação por trás de cada rótulo. */
export function TopTrafficSourcesGrid() {
  return (
    <Card
      className="h-full"
      title={
        <span className="inline-flex items-center gap-2">
          Top Traffic Sources <InfoHint text="Shows which channels drive the most traffic." />
        </span>
      }
      actions={<CardMenu items={TRAFFIC_MENU} />}
    >
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
        {TRAFFIC_BRANDS.map((source) => (
          <li key={source.id} className={`relative h-10 w-full overflow-hidden rounded-ds-sm ${TINT_10[source.tone]}`}>
            <div className={`absolute inset-y-0 start-0 ${TINT_20[source.tone]}`} style={{ width: `${source.percent}%` }} />
            <div className="relative flex h-full items-center justify-between px-3.75 font-ds-text">
              <span className="flex items-center text-ds-card-title font-semibold text-ds-ink">
                <BrandIcon name={source.brand} />
                {source.label}
              </span>
              <span className="text-ds-caption font-semibold text-ds-ink-muted-48">{source.total}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
