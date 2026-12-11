import type { TableColumn } from "@ds";
import { Table } from "@ds";
import { Icon } from "@/components/Icon";
import { PROFILE_ABOUT, PROFILE_EXPERIENCE, PROFILE_TASKS, type ProfileTask } from "@/data/crm/profile";
import { cn } from "@ds/lib/cn";
import { PersonCell } from "../PersonCell";
import { PlainLink } from "../PlainLink";
import { TONE_SOLID } from "../tone";
import { ToneBadge } from "../ToneBadge";

const TASK_COLUMNS: TableColumn<ProfileTask>[] = [
  {
    key: "task",
    header: "Task",
    sortable: true,
    sortValue: (task) => task.title,
    render: (task) => (
      <span className="flex flex-col">
        <PlainLink className="font-medium text-ds-ink">{task.title}</PlainLink>
        <small className="font-ds-text text-ds-fine-print text-ds-ink-muted-48">{task.due}</small>
      </span>
    ),
  },
  { key: "status", header: "Status", render: (task) => <ToneBadge tone={task.status.tone}>{task.status.label}</ToneBadge> },
  { key: "by", header: "Assigned By", render: (task) => <PersonCell name={task.assignedBy.name} subtitle={task.assignedBy.email} /> },
  { key: "start", header: "Start Date", render: (task) => task.startDate },
  { key: "priority", header: "Priority", render: (task) => <ToneBadge tone={task.priority.tone}>{task.priority.label}</ToneBadge> },
  { key: "progress", header: "Progress", sortable: true, sortValue: (task) => task.progress, render: (task) => `${task.progress}%` },
  { key: "time", header: "Total Time Spent", render: (task) => task.timeSpent },
  {
    key: "edit",
    header: "",
    render: (task) => (
      <a href="#!" aria-label={`Edit ${task.title}`} onClick={(event) => event.preventDefault()} className="text-ds-ink-muted-48 hover:text-ds-primary">
        <Icon name="tabler:pencil" className="size-4.5" />
      </a>
    ),
  },
];

function SectionTitle({ icon, children }: { icon: string; children: string }) {
  return (
    <div className="my-5 flex items-center gap-1.5">
      <Icon name={icon} className="size-4" />
      <h4 className="font-ds-text text-ds-caption-strong font-semibold uppercase">{children}</h4>
    </div>
  );
}

const rowKey = (task: ProfileTask) => task.id;

/** Aba "About Me": texto, experiência profissional em linha do tempo e tabela de tarefas. */
export function ProfileAbout() {
  return (
    <div>
      {PROFILE_ABOUT.map((paragraph) => (
        <p key={paragraph} className="mb-4 font-ds-text text-ds-caption text-ds-ink-muted-80">
          {paragraph}
        </p>
      ))}
      <SectionTitle icon="tabler:briefcase">Professional Experience:</SectionTitle>
      <ol className="m-0 list-none p-0">
        {PROFILE_EXPERIENCE.map((entry, index) => (
          <li key={entry.period} className="flex gap-4">
            <span className="w-24 shrink-0 text-right font-ds-text text-ds-caption text-ds-ink-muted-48">{entry.period}</span>
            <div className="relative flex w-4 shrink-0 justify-center">
              {index < PROFILE_EXPERIENCE.length - 1 ? (
                <span aria-hidden className="absolute top-3 bottom-0 left-1/2 border-l border-dashed border-ds-hairline" />
              ) : null}
              <span aria-hidden className={cn("relative z-[1] mt-1 size-3 rounded-ds-full", TONE_SOLID[entry.tone])} />
            </div>
            <div className="flex-1 pb-6">
              <h5 className="mb-1 font-ds-text text-ds-caption-strong font-semibold">{entry.role}</h5>
              <p className="mb-1 font-ds-text text-ds-caption text-ds-ink-muted-48">{entry.summary}</p>
              <span className="font-ds-text text-ds-caption font-semibold text-ds-ink-muted-48">{entry.company}</span>
            </div>
          </li>
        ))}
      </ol>
      <SectionTitle icon="tabler:list-check">Tasks Overview:</SectionTitle>
      <Table columns={TASK_COLUMNS} rows={PROFILE_TASKS} rowKey={rowKey} density="compact" appearance="flush" footerLabel={false} />
    </div>
  );
}
