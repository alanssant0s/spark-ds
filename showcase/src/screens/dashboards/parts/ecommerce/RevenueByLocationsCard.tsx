import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { REVENUE_MARKERS, REVENUE_ROUTES } from "@/data/dashboards/worldMap";
import { REVENUE_BY_LOCATION } from "@/data/dashboards/ecommerce";
import { CardMenu } from "../CardMenu";
import { MilestoneNotice } from "../MilestoneNotice";
import { TEXT_TONE } from "../tones";
import { WorldMap } from "../WorldMap";

/** Altura do contêiner do mapa no Spark. */
const MAP_HEIGHT = 206;

const MENU_ITEMS = [
  { id: "map", label: "View Full Map" },
  { id: "export", label: "Export Revenue Data" },
  { id: "filter", label: "Filter By Region" },
  { id: "remove", label: "Remove Widget", danger: true },
];

/** Mapa com rotas, meta batida e ranking de receita por país. */
export function RevenueByLocationsCard() {
  return (
    <Card className="h-full" title="Revenue By Locations" actions={<CardMenu items={MENU_ITEMS} />} bodyClassName="pt-1.25">
      <WorldMap markers={REVENUE_MARKERS} routes={REVENUE_ROUTES} label="Revenue by location map" height={MAP_HEIGHT} />
      <MilestoneNotice className="mt-5 mb-5" message="You've just hit a new record.." value="25.9k" caption="Order" />
      <ul className="m-0 list-none space-y-2.5 p-0">
        {REVENUE_BY_LOCATION.map((location) => (
          <li key={location.id} className="flex items-center gap-2.5 font-ds-text text-ds-ink">
            <Icon name="tabler:circle" className={TEXT_TONE[location.tone]} />
            <span>{location.country}</span>
            <p className="ms-auto">
              <span className="font-semibold">{location.revenue}</span>{" "}
              <span className="text-ds-ink-muted-48">Revenue</span>
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
