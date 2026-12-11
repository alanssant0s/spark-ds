import { Avatar, Badge, Button, Card } from "@ds";
import { APPROVAL, TEAM_UPDATE } from "@/data/dashboards/widgetsMixed";
import { ToneProgress } from "../ToneProgress";

function AvatarStack({ names }: { names: string[] }) {
  return (
    <div className="flex -space-x-2">
      {names.map((name) => (
        <Avatar key={name} name={name} size="sm" className="ring-2 ring-ds-canvas" />
      ))}
    </div>
  );
}

/** Convite para atualizar o projeto: equipe aguardando e botão "Update Project". */
export function ProjectNudgeCard() {
  return (
    <Card>
      <p className="mb-5 font-ds-text text-ds-caption text-ds-ink-muted-48">
        ★ <span className="text-ds-ink">Dane</span>, Your Project Progress Can <span className="font-semibold text-ds-ink">Inspire</span> Your Team
      </p>
      <div className="mb-5">
        <AvatarStack names={TEAM_UPDATE.reviewers} />
      </div>
      <p className="mb-1 font-ds-text text-ds-caption text-ds-ink">
        <span className="font-semibold">{TEAM_UPDATE.waiting} Team Members</span> are currently waiting for your update on this project.
      </p>
      <p className="mb-5 font-ds-text text-ds-fine-print text-ds-ink-muted-48">
        Share your progress and the team will be notified instantly.
      </p>
      <Button className="w-full rounded-full bg-ds-info hover:bg-ds-info">Update Project</Button>
    </Card>
  );
}

/** Pedido de aprovação do "Design System Revamp" com progresso. */
export function ApprovalCard() {
  return (
    <Card>
      <div className="mb-5 flex items-start justify-between gap-2">
        <div>
          <h6 className="mb-1 font-ds-text text-ds-caption font-semibold text-ds-ink">Project Update Needed</h6>
          <span className="font-ds-text text-ds-fine-print text-ds-ink-muted-48">Your team is waiting for your input</span>
        </div>
        <Badge tone="warning">Pending</Badge>
      </div>
      <div className="mb-5 flex items-center gap-2">
        <AvatarStack names={APPROVAL.reviewers} />
        <small className="font-ds-text text-ds-fine-print text-ds-ink-muted-48">{APPROVAL.extraReviewers}</small>
      </div>
      <p className="mb-1 font-ds-text text-ds-caption text-ds-ink">
        <span className="font-semibold">{APPROVAL.title}</span> requires your final approval.
      </p>
      <p className="mb-5 font-ds-text text-ds-fine-print text-ds-ink-muted-48">
        Once approved, the development team will begin implementing the new UI components.
      </p>
      <div className="mb-5">
        <div className="mb-2 flex justify-between font-ds-text text-ds-fine-print">
          <span className="text-ds-ink-muted-48">Progress</span>
          <span className="font-semibold text-ds-ink">{APPROVAL.percent}%</span>
        </div>
        <ToneProgress value={APPROVAL.percent} tone="success" label="Approval progress" heightClass="h-2" />
      </div>
      <Button className="w-full rounded-full">Review &amp; Approve</Button>
    </Card>
  );
}
