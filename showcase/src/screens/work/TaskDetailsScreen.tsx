import { useState } from "react";
import { RECENT_ACTIVITY, TASK_COMMENTS, TASK_FILES, TASK_OVERVIEW, TASK_STATUS_OPTIONS, TASK_TEAM_IDS } from "@/data/work/details";
import { ActivityFeed } from "./parts/ActivityFeed";
import { CommentThread } from "./parts/CommentThread";
import { DetailLayout } from "./parts/DetailLayout";
import { DetailOverview } from "./parts/DetailOverview";
import { DetailSidebar } from "./parts/DetailSidebar";
import { IconTabs, type IconTabItem } from "./parts/IconTabs";

type TaskTab = "comments" | "activity";

const TABS: readonly IconTabItem[] = [
  { id: "comments", label: "Comments", icon: "tabler:message-circle" },
  { id: "activity", label: "Activity", icon: "tabler:activity" },
];

const TASK_COMMENT_COUNT = 15;
const TASK_COMMENT_PAGES = ["prev", "1", "2", "3", "...", "5", "6", "next"] as const;

export default function TaskDetailsScreen() {
  const [tab, setTab] = useState<TaskTab>("comments");

  return (
    <DetailLayout
      main={
        <DetailOverview
          title={TASK_OVERVIEW.title}
          updated={TASK_OVERVIEW.updated}
          status={TASK_OVERVIEW.status}
          statusTone={TASK_OVERVIEW.statusTone}
          editLabel="Edit Task"
          descriptionTitle="Task Description:"
          paragraphs={TASK_OVERVIEW.descriptionParagraphs}
          factLabelSize="2xs"
          facts={[
            { label: "Created Date:", value: TASK_OVERVIEW.createdDate },
            { label: "Due Date:", value: TASK_OVERVIEW.dueDate, tone: "danger" },
            { label: "Assigned To:", value: TASK_OVERVIEW.assignedTo },
            { label: "Priority:", value: TASK_OVERVIEW.priority, tone: "danger" },
          ]}
        >
          <IconTabs items={TABS} value={tab} onChange={(id) => setTab(id as TaskTab)} />
          <div className="mt-5">
            {tab === "comments" ? <CommentThread comments={TASK_COMMENTS} total={TASK_COMMENT_COUNT} pages={TASK_COMMENT_PAGES} compactPager /> : null}
            {tab === "activity" ? <ActivityFeed entries={RECENT_ACTIVITY} /> : null}
          </div>
        </DetailOverview>
      }
      sidebar={<DetailSidebar statusOptions={TASK_STATUS_OPTIONS} initialStatus="New" teamIds={TASK_TEAM_IDS} files={TASK_FILES} />}
    />
  );
}
