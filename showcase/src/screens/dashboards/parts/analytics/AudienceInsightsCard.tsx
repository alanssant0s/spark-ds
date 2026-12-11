import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { AUDIENCE_COUNTERS, TOP_PAGES, USERS_DONUT_LABELS, USERS_DONUT_SERIES } from "@/data/dashboards/analytics";
import { USERS_DONUT_HEIGHT, buildUsersDonut } from "../../charts/analyticsCharts";
import { CardMenu } from "../CardMenu";
import { COMPACT_CELL_CLASS, CompactTable } from "../CompactTable";
import { PacesChart } from "../PacesChart";

const MENU_ITEMS = [
  { id: "report", label: "View Detailed Report" },
  { id: "export", label: "Export Analytics" },
  { id: "filters", label: "Apply Filters" },
  { id: "remove", label: "Remove Widget", danger: true },
];

const HEADERS = ["Page", "Views", "B. Rate"];

export function AudienceInsightsCard() {
  return (
    <Card className="h-full" title="Audience Insights" actions={<CardMenu items={MENU_ITEMS} />} flush>
      <div className="grid grid-cols-2 border-b border-ds-hairline">
        {AUDIENCE_COUNTERS.map((counter) => (
          <h3
            key={counter.id}
            className="flex items-center justify-center gap-2.5 border-e border-dashed border-ds-hairline p-3 font-ds-secondary text-xl leading-normal font-normal text-ds-ink last:border-e-0"
          >
            <Icon name={counter.icon} />
            {counter.value}
          </h3>
        ))}
      </div>
      <div className="p-5">
        <PacesChart
          type="donut"
          series={USERS_DONUT_SERIES}
          options={{ labels: USERS_DONUT_LABELS }}
          height={USERS_DONUT_HEIGHT}
          build={buildUsersDonut}
        />
        <div className="mt-2.5 overflow-x-auto">
          <CompactTable headers={HEADERS}>
            {TOP_PAGES.map((page) => (
              <tr key={page.id}>
                <td className={`${COMPACT_CELL_CLASS} text-ds-ink-muted-48`}>{page.path}</td>
                <td className={COMPACT_CELL_CLASS}>{page.views}</td>
                <td className={COMPACT_CELL_CLASS}>{page.bounceRate}</td>
              </tr>
            ))}
          </CompactTable>
        </div>
        <div className="mt-2 text-center">
          <Button size="sm" variant="primary" className="bg-ds-secondary hover:bg-ds-secondary">
            View All <Icon name="tabler:arrow-right" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
