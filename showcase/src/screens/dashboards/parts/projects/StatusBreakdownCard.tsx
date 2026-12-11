import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { PROJECT_STATUS_LABELS, PROJECT_STATUS_SERIES } from "@/data/dashboards/chartSeries";
import { STATUS_BREAKDOWN_MENU, STATUS_LEGEND } from "@/data/dashboards/projects";
import { PROJECT_STATUS_HEIGHT, buildProjectStatus } from "../../charts/projectsCharts";
import { CardMenu } from "../CardMenu";
import { PacesChart } from "../PacesChart";
import { TEXT_TONE } from "../tones";

/** "Project Status Breakdown": radialBar de quatro anéis com legenda numérica. */
export function StatusBreakdownCard() {
  return (
    <Card className="h-full" bodyClassName="pt-0" title="Project Status Breakdown" actions={<CardMenu items={STATUS_BREAKDOWN_MENU} />}>
      <PacesChart type="radialBar" series={PROJECT_STATUS_SERIES} height={PROJECT_STATUS_HEIGHT} build={buildProjectStatus} />
      <p className="sr-only">Series: {PROJECT_STATUS_LABELS.join(", ")}</p>
      <ul className="m-0 grid list-none grid-cols-1 gap-x-5 p-0 md:grid-flow-col md:grid-cols-2 md:grid-rows-2">
        {STATUS_LEGEND.map((item) => (
          <li key={item.id} className="flex justify-between p-1.5">
            <div>
              <Icon name="tabler:circle-filled" className={`me-1 inline-block align-middle text-xs ${TEXT_TONE[item.tone]}`} />
              <span className="align-middle font-semibold">{item.label}</span>
            </div>
            <span className="text-end font-semibold text-ds-ink-muted-48">
              <Icon
                name={item.delta === "up" ? "tabler:chevron-up" : "tabler:chevron-down"}
                className={`inline-block ${item.delta === "up" ? "text-ds-success" : "text-ds-danger"}`}
              />{" "}
              {item.count}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
