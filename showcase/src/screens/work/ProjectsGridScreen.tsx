import { useMemo, useState } from "react";
import { Button, Card } from "@ds";
import { GRID_PROJECTS, PROJECT_DEADLINES, PROJECT_GRID_STATUSES, PROJECT_TEAMS } from "@/data/work/projects";
import { FilterSelect } from "./parts/FilterSelect";
import { NumberedPager } from "./parts/NumberedPager";
import { ProjectCard } from "./parts/ProjectCard";
import { SearchBox } from "./parts/SearchBox";
import { ViewToggle } from "./parts/ViewToggle";

/** O tema exibe cinco páginas no pager do grid, embora só a primeira tenha cartões. */
const GRID_PAGE_COUNT = 5;

type GridFilters = {
  query: string;
  status: string;
  team: string;
  deadline: string;
};

const EMPTY_FILTERS: GridFilters = { query: "", status: "", team: "", deadline: "" };

export default function ProjectsGridScreen() {
  const [projects, setProjects] = useState(GRID_PROJECTS);
  const [draft, setDraft] = useState<GridFilters>(EMPTY_FILTERS);
  const [applied, setApplied] = useState<GridFilters>(EMPTY_FILTERS);
  const [page, setPage] = useState(1);

  const visible = useMemo(() => {
    const needle = applied.query.trim().toLowerCase();
    return projects.filter((project) => !needle || project.name.toLowerCase().includes(needle));
  }, [projects, applied.query]);

  const updateDraft = (patch: Partial<GridFilters>) => setDraft((current) => ({ ...current, ...patch }));

  return (
    <div>
      <Card className="mb-5" bodyClassName="bg-ds-surface-pearl/20 p-5">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-3">
          <SearchBox
            placeholder="Search project name..."
            className="sm:w-full"
            value={draft.query}
            onChange={(query) => {
              updateDraft({ query });
              setApplied((current) => ({ ...current, query }));
            }}
          />
          <div className="flex flex-wrap items-center gap-2.5 md:flex-nowrap lg:col-span-2">
            <span className="me-2.5 font-ds-text text-ds-body font-semibold text-ds-ink">Filter By:</span>
            <FilterSelect
              icon="tabler:activity"
              placeholder="Status"
              options={PROJECT_GRID_STATUSES}
              value={draft.status}
              onChange={(status) => updateDraft({ status })}
              className="w-37"
            />
            <FilterSelect
              icon="tabler:users"
              placeholder="Team"
              options={PROJECT_TEAMS}
              value={draft.team}
              onChange={(team) => updateDraft({ team })}
              className="w-41"
            />
            <FilterSelect
              icon="tabler:calendar-clock"
              placeholder="Deadline"
              options={PROJECT_DEADLINES}
              value={draft.deadline}
              onChange={(deadline) => updateDraft({ deadline })}
              className="w-39.25"
            />
            <Button className="bg-ds-secondary! hover:bg-ds-secondary!" onClick={() => setApplied(draft)}>
              Apply
            </Button>
            <div className="md:ms-auto">
              <ViewToggle active="grid" />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-4">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onDelete={(id) => setProjects((current) => current.filter((item) => item.id !== id))}
          />
        ))}
      </div>

      <div className="mt-5">
        <NumberedPager page={page} totalPages={GRID_PAGE_COUNT} onPageChange={setPage} />
      </div>
    </div>
  );
}
