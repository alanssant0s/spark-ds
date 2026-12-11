import { Card, DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import type { GridProject } from "@/data/work/projects";
import { memberNames } from "@/data/work/members";
import { IconTile } from "./IconTile";
import { MemberAvatarGroup } from "./MemberAvatarGroup";
import { ProgressRow } from "./ProgressRow";
import { ToneBadge } from "./ToneBadge";

export type ProjectCardProps = {
  project: GridProject;
  onDelete: (id: string) => void;
};

/** Cartão do grid "My Projects": capa, status, quatro métricas, time e progresso. */
export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const noop = () => undefined;
  return (
    <Card className="h-fit" bodyClassName="p-5">
      <div className="mb-5 flex border-b border-ds-hairline pb-6">
        <IconTile icon={project.icon} tone={project.iconTone ?? project.tone} className="me-6 size-12 text-2xl" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <h5 className="mb-1.25 flex items-center font-ds-text text-[15px] font-medium text-ds-ink">
              <a href="#apps-projects-details" className="leading-tight hover:text-ds-primary">
                {project.name}
              </a>
            </h5>
            <ToneBadge tone={project.tone} label>
              {project.status}
            </ToneBadge>
          </div>
          <p className="font-ds-text text-[11px] text-ds-ink-muted-48">{project.updated}</p>
        </div>
        <div className="ms-3">
        <DropdownMenu
          trigger={
            <button
              type="button"
              aria-label={`${project.name} options`}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-ds-md text-ds-ink-muted-48 hover:bg-ds-surface-pearl"
            >
              <Icon name="tabler:dots-vertical" className="size-4.5" />
            </button>
          }
          items={[
            { id: "share", label: "Share", onSelect: noop },
            { id: "edit", label: "Edit", onSelect: noop },
            { id: "block", label: "Block", onSelect: noop },
            { id: "delete", label: "Delete", danger: true, onSelect: () => onDelete(project.id) },
          ]}
        />
        </div>
      </div>

      <div className="mb-5 grid items-start gap-5 md:grid-cols-2">
        {project.metrics.map((metric) => (
          <div key={metric.icon} className="flex items-center gap-2.5">
            <Icon name={metric.icon} className="size-4 shrink-0 text-ds-ink-muted-48" />
            <div className="min-w-0">
              <div className="font-ds-text text-ds-body font-medium text-ds-ink">{metric.value}</div>
              <small className="font-ds-text text-ds-fine-print text-ds-ink-muted-48">{metric.caption}</small>
            </div>
          </div>
        ))}
      </div>

      <p className="mb-2.5 pt-2.5 font-ds-text text-ds-fine-print font-semibold text-ds-ink-muted-48">Team Members:</p>
      <div className="mb-5">
        <MemberAvatarGroup names={memberNames(project.memberIds)} size="xs" />
      </div>
      <ProgressRow label="Progress" value={project.progress} tone={project.tone} />
    </Card>
  );
}
