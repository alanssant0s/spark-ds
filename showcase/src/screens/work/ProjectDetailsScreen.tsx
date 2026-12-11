import { useState } from "react";
import {
  PROJECT_COMMENT_COUNT,
  PROJECT_COMMENTS,
  PROJECT_FILES,
  PROJECT_OVERVIEW,
  PROJECT_STATUS_OPTIONS,
  PROJECT_TASKS,
  RECENT_ACTIVITY,
} from "@/data/work/details";
import { PROJECT_TEAM } from "@/data/work/members";
import { ActivityFeed } from "./parts/ActivityFeed";
import { CommentThread } from "./parts/CommentThread";
import { DetailLayout } from "./parts/DetailLayout";
import { DetailOverview } from "./parts/DetailOverview";
import { DetailSidebar } from "./parts/DetailSidebar";
import { IconTabs, type IconTabItem } from "./parts/IconTabs";
import { ProjectTaskList } from "./parts/ProjectTaskList";

type ProjectTab = "comments" | "tasks" | "activity";

const TABS: readonly IconTabItem[] = [
  { id: "comments", label: "Comments", icon: "tabler:message-circle" },
  { id: "tasks", label: "Task List", icon: "tabler:list-check" },
  { id: "activity", label: "Activity", icon: "tabler:activity" },
];

const COVER_LOGO_SRC = `${import.meta.env.BASE_URL}images/logos/starbucks.svg`;

/** Logo do cliente sobre o fundo neutro (capa do projeto). */
function ProjectCover() {
  return (
    <div className="me-5 flex size-20 shrink-0 items-center justify-center rounded-ds-xs bg-ds-surface-pearl">
      <img src={COVER_LOGO_SRC} alt="" className="h-12" />
    </div>
  );
}

export default function ProjectDetailsScreen() {
  const [tab, setTab] = useState<ProjectTab>("comments");

  return (
    <DetailLayout
      main={
        <DetailOverview
          title={PROJECT_OVERVIEW.name}
          updated={PROJECT_OVERVIEW.updated}
          status={PROJECT_OVERVIEW.status}
          statusTone={PROJECT_OVERVIEW.statusTone}
          cover={<ProjectCover />}
          editLabel="Edit"
          descriptionTitle="Project Description:"
          paragraphs={PROJECT_OVERVIEW.descriptionParagraphs}
          facts={PROJECT_OVERVIEW.facts}
        >
          <IconTabs items={TABS} value={tab} onChange={(id) => setTab(id as ProjectTab)} />
          <div className="mt-5">
            {tab === "comments" ? <CommentThread comments={PROJECT_COMMENTS} total={PROJECT_COMMENT_COUNT} /> : null}
            {tab === "tasks" ? <ProjectTaskList tasks={PROJECT_TASKS} /> : null}
            {tab === "activity" ? <ActivityFeed entries={RECENT_ACTIVITY} /> : null}
          </div>
        </DetailOverview>
      }
      sidebar={
        <DetailSidebar
          statusOptions={PROJECT_STATUS_OPTIONS}
          initialStatus="On Track"
          teamIds={PROJECT_TEAM.map((member) => member.id)}
          files={PROJECT_FILES}
        />
      }
    />
  );
}
