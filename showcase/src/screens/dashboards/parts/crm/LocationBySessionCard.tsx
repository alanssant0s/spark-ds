import { Card } from "@ds";
import { LOCATION_MENU, LOCATION_SESSIONS } from "@/data/dashboards/crm";
import type { HighlightCode } from "@/data/dashboards/worldMap";
import { CardMenu } from "../CardMenu";
import { Flag } from "../Flag";
import { MapZoomControls } from "../MapZoomControls";
import { COMPACT_CELL_CLASS, CompactTable } from "../CompactTable";
import { WorldMap } from "../WorldMap";

const SELECTED_REGIONS: HighlightCode[] = ["AU", "US", "IN"];
const HEADERS = ["Country", "Sessions", "Users", "Share"];

/** "Location By Session": mapa com zoom e resumo por país. */
export function LocationBySessionCard() {
  return (
    <Card className="h-full" title="Location By Session" actions={<CardMenu items={LOCATION_MENU} />}>
      <div className="relative">
        <MapZoomControls />
        <WorldMap highlights={SELECTED_REGIONS} label="Sessions by location map" />
      </div>
      <div className="mt-5 overflow-x-auto">
        <CompactTable headers={HEADERS}>
          {LOCATION_SESSIONS.map((row) => (
            <tr key={row.id}>
              <td className={COMPACT_CELL_CLASS}>
                <span className="inline-flex items-center gap-2">
                  <Flag code={row.flag} label={row.country} className="size-4" />
                  {row.country}
                </span>
              </td>
              <td className={COMPACT_CELL_CLASS}>{row.sessions}</td>
              <td className={COMPACT_CELL_CLASS}>{row.users}</td>
              <td className={COMPACT_CELL_CLASS}>{row.share}</td>
            </tr>
          ))}
        </CompactTable>
      </div>
    </Card>
  );
}
