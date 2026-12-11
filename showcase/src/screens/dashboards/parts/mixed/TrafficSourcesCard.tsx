import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { TRAFFIC_LEGEND, TRAFFIC_SEGMENTS, TRAFFIC_URLS } from "@/data/dashboards/widgetsMixed";
import { COMPACT_CELL_CLASS, CompactTable } from "../CompactTable";
import { FILL_BG, TEXT_TONE } from "../tones";
import { CardHeaderTools } from "./CardHeaderTools";

const HEADERS = ["URL", "Views", "Uniques"];

/** "Traffic Sources": total ao vivo, barra empilhada e tabela de URLs. */
export function TrafficSourcesCard() {
  return (
    <Card className="h-full" title="Traffic Sources" actions={<CardHeaderTools />}>
      <div className="mb-2.5 flex justify-between gap-5">
        <div>
          <h3 className="mb-2.5 font-ds-text text-ds-display-md font-bold text-ds-ink">8,975</h3>
          <p className="font-ds-text text-ds-caption font-semibold text-ds-ink-muted-48">Right Now</p>
        </div>
        <ul className="m-0 list-none p-0 font-ds-text text-ds-caption text-ds-ink-muted-48">
          {TRAFFIC_LEGEND.map((item) => (
            <li key={item.id} className="flex items-center gap-1">
              <Icon name="tabler:caret-right-filled" className={item.tone ? TEXT_TONE[item.tone] : undefined} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-5 flex h-2.5 w-full overflow-hidden rounded-ds-sm bg-ds-surface-pearl">
        {TRAFFIC_SEGMENTS.map((segment) => (
          <div key={segment.id} className={`h-full ${FILL_BG[segment.tone]}`} style={{ width: `${segment.percent}%` }} />
        ))}
      </div>
      <div className="overflow-x-auto">
        <CompactTable headers={HEADERS} nowrap={false}>
          {TRAFFIC_URLS.map((row) => (
            <tr key={row.id}>
              <td className={`${COMPACT_CELL_CLASS} underline decoration-dashed underline-offset-4`}>{row.url}</td>
              <td className={COMPACT_CELL_CLASS}>{row.views}</td>
              <td className={COMPACT_CELL_CLASS}>{row.uniques}</td>
            </tr>
          ))}
        </CompactTable>
      </div>
      <p className="mt-5 flex items-center justify-center gap-1 font-ds-text text-ds-caption font-semibold text-ds-ink">
        View all Links <Icon name="tabler:link" />
      </p>
    </Card>
  );
}
