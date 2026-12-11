import type { DragHandlers, DropHandlers } from "./useDragAndDrop";
import { Button, Card, DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import { MEMBERS } from "@/data/work/members";
import type { TeamCard } from "@/data/work/teams";
import { cn } from "@ds/lib/cn";
import { MemberAvatarGroup } from "./MemberAvatarGroup";
import { ProgressRow } from "./ProgressRow";
import { ToneBadge } from "./ToneBadge";

export type TeamCardViewProps = {
  team: TeamCard;
  /** Posição no quadro: gira o conjunto de avatares para variar entre times. */
  index: number;
  dragging: boolean;
  dropTarget: boolean;
  dragHandlers: DragHandlers;
  dropHandlers: DropHandlers;
  onDelete: (id: string) => void;
};

/** Cartão de time do "Team Board": arrastável para reordenar. */
export function TeamCardView({ team, index, dragging, dropTarget, dragHandlers, dropHandlers, onDelete }: TeamCardViewProps) {
  const names = Array.from(
    { length: team.visibleMembers },
    (_, offset) => MEMBERS[(index + offset) % MEMBERS.length].name,
  );
  const extra = team.totalMembers - team.visibleMembers;

  return (
    <div
      {...dragHandlers}
      {...dropHandlers}
      className={cn(
        "cursor-grab rounded-ds-lg transition-opacity active:cursor-grabbing",
        dragging && "opacity-40",
        dropTarget && "ring-2 ring-ds-primary",
      )}
    >
      <Card
        className="h-full"
        title={
          <span className="flex items-center">
            {team.name}
            <ToneBadge tone={team.badgeTone} variant="solid" label className="ms-2.5">
              {team.badge}
            </ToneBadge>
          </span>
        }
        actions={
          <DropdownMenu
            trigger={
              <button
                type="button"
                aria-label={`${team.name} options`}
                className="inline-flex cursor-pointer items-center border-0 bg-transparent p-0 text-lg text-ds-ink-muted-48 hover:text-ds-ink"
              >
                <Icon name="tabler:dots-vertical" className="size-[1em]" />
              </button>
            }
            items={[
              { id: "edit", label: "Edit", onSelect: () => undefined },
              { id: "delete", label: "Delete", danger: true, onSelect: () => onDelete(team.id) },
            ]}
          />
        }
        bodyClassName="flex flex-col justify-between"
      >
        <div className="mb-5 grid gap-5 md:grid-cols-2">
          <div>
            <p className="mb-2.5 font-ds-text text-ds-body text-ds-ink-muted-48">{`Total ${team.totalMembers} members`}</p>
            <MemberAvatarGroup names={names} extra={extra} />
          </div>
          <div className="flex items-start gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-ds-full bg-ds-surface-pearl text-ds-ink">
              <Icon name="tabler:medal" className="size-4" />
            </span>
            <div>
              <h6 className="mb-1.25 text-ds-fine-print font-medium uppercase text-ds-ink-muted-48">Ranking</h6>
              <p className="font-ds-text text-ds-body font-medium text-ds-ink">{`#${team.rank}`}</p>
            </div>
          </div>
        </div>
        <div className="pb-5">
          <p className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-48">{team.description}</p>
        </div>
        <div className="mb-5">
          <ProgressRow label={team.progressLabel} value={team.progress} tone="primary" labelSize="sm" />
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center font-ds-text text-ds-fine-print text-ds-ink-muted-48">
            <Icon name="tabler:clock" className="me-1.25 size-3.25" />
            {`Updated ${team.updated}`}
          </span>
          <Button size="sm" href="#apps-projects-details" draggable={false} className="rounded-full!">
            Details
          </Button>
        </div>
      </Card>
    </div>
  );
}
