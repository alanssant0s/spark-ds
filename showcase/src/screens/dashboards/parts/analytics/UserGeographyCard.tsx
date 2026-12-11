import { Card } from "@ds";
import { COUNTRY_SESSIONS } from "@/data/dashboards/analytics";
import type { HighlightCode } from "@/data/dashboards/worldMap";
import { CardMenu } from "../CardMenu";
import { CountryShareList } from "../CountryShareList";
import { InfoHint } from "../InfoHint";
import { MapZoomControls } from "../MapZoomControls";
import { WorldMap } from "../WorldMap";

const SELECTED_REGIONS: HighlightCode[] = ["CA", "US", "RU", "IN"];

const MENU_ITEMS = [
  { id: "geo", label: "Open Geo Visualization" },
  { id: "export", label: "Export Geo Metrics" },
  { id: "filters", label: "Country Filters" },
  { id: "remove", label: "Remove Widget", danger: true },
];

export function UserGeographyCard() {
  return (
    <Card
      title={
        <span className="inline-flex items-center gap-2">
          User Geography Intelligence <InfoHint text="Deep insight into user distribution across the globe." />
        </span>
      }
      actions={<CardMenu items={MENU_ITEMS} />}
      bodyClassName="pt-0"
    >
      <div className="grid grid-cols-1 items-center md:grid-cols-12 md:gap-5">
        <div className="relative md:col-span-7">
          <MapZoomControls />
          <WorldMap highlights={SELECTED_REGIONS} label="Sessions by country map" />
        </div>
        <div className="p-2.5 md:col-span-5 md:p-5">
          <CountryShareList countries={COUNTRY_SESSIONS} />
        </div>
      </div>
    </Card>
  );
}
