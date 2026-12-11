import { Avatar } from "@ds";
import { Icon } from "@/components/Icon";
import { PROJECTS, PROJECT_STATUS_TONE, type ProjectRow } from "@/data/dashboards/projects";
import { LabeledValue } from "../LabeledValue";
import { TEXT_TONE } from "../tones";
import { WorkListCard } from "./WorkListCard";

const searchText = (row: ProjectRow): string => `${row.client} ${row.name} ${row.lead} ${row.team} ${row.status}`;

function renderProject(row: ProjectRow) {
  return (
    <>
      <LabeledValue label={row.client} strong className="min-w-36">
        {row.name}
      </LabeledValue>
      <LabeledValue label="Deadline">{row.deadline}</LabeledValue>
      <LabeledValue label="Budget">{row.budget}</LabeledValue>
      <div className="flex shrink-0 items-center gap-2.5">
        <Avatar name={row.lead} size="sm" className="shrink-0" />
        <LabeledValue label={row.team}>{row.lead}</LabeledValue>
      </div>
      <LabeledValue label="Status">
        <span className="inline-flex items-center gap-1">
          <Icon name="tabler:circle" className={`text-xs ${TEXT_TONE[PROJECT_STATUS_TONE[row.status]]}`} />
          {row.status}
        </span>
      </LabeledValue>
    </>
  );
}

/** "Ongoing Projects": lista paginada com prazo, orçamento, responsável e status. */
export function OngoingProjectsCard() {
  return (
    <WorkListCard
      title="Ongoing Projects"
      rows={PROJECTS}
      rowKey={(row) => row.id}
      searchText={searchText}
      unit="projects"
      summary={
        <>
          <strong>31</strong> Active projects out of <span className="font-medium">958</span>
        </>
      }
      renderRow={renderProject}
    />
  );
}
