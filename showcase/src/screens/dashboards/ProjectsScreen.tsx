import { OngoingProjectsCard } from "./parts/projects/OngoingProjectsCard";
import { PerformanceOverviewCard } from "./parts/projects/PerformanceOverviewCard";
import { ProjectKpiBar } from "./parts/projects/ProjectKpiBar";
import { ScheduleCard } from "./parts/projects/ScheduleCard";
import { StatusBreakdownCard } from "./parts/projects/StatusBreakdownCard";
import { TasksCard } from "./parts/projects/TasksCard";

/** Dashboard Projects (`dashboard-projects`). */
export default function ProjectsScreen() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
      <div className="space-y-5 xl:col-span-3">
        <ProjectKpiBar />
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <StatusBreakdownCard />
          <div className="xl:col-span-2">
            <PerformanceOverviewCard />
          </div>
        </div>
      </div>
      <ScheduleCard />

      <div className="grid grid-cols-1 gap-5 xl:col-span-4 xl:grid-cols-2">
        <OngoingProjectsCard />
        <TasksCard />
      </div>
    </div>
  );
}
