import { Card } from "@ds";
import { BROWSER_SHARES } from "@/data/dashboards/analytics";
import { BrandIcon } from "../BrandIcon";
import { CardMenu } from "../CardMenu";
import { DeltaText } from "../DeltaText";

const MENU_ITEMS = [
  { id: "report", label: "View Browser Report" },
  { id: "export", label: "Export Session Data" },
  { id: "filter", label: "Filter Browsers" },
  { id: "remove", label: "Remove Widget", danger: true },
];

export function SessionsByBrowserCard() {
  return (
    <Card className="h-full" title="Sessions by Browser" actions={<CardMenu items={MENU_ITEMS} />} bodyClassName="px-2 py-2">
      <ul className="m-0 list-none p-0">
        {BROWSER_SHARES.map((browser) => (
          <li key={browser.id} className="flex items-center justify-between p-2.5 font-ds-text font-semibold">
            <span className="flex items-center gap-1.25 text-ds-card-title text-ds-ink">
              <BrandIcon name={browser.brand} className="h-6.5" />
              {browser.label}
            </span>
            <span className="text-ds-ink-muted-48">{browser.share}</span>
            <DeltaText direction={browser.delta.direction} value={browser.delta.value} className="text-ds-ink-muted-48" />
          </li>
        ))}
      </ul>
    </Card>
  );
}
