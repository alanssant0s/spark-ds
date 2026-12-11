import type { ReactNode } from "react";
import { Button, Modal } from "@ds";
import { MemberAvatar } from "./MemberAvatar";
import { Icon } from "@/components/Icon";
import type { Issue } from "@/data/work/issues";
import { ToneBadge } from "./ToneBadge";
import { ToneProgress } from "./ToneProgress";

export type IssueDetailsModalProps = {
  issue: Issue | null;
  onClose: () => void;
  onEdit: (issue: Issue) => void;
  onDelete: (issue: Issue) => void;
};

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 font-ds-text text-ds-fine-print text-ds-ink-muted-48">{label}</p>
      <div className="font-ds-text text-ds-caption text-ds-ink">{children}</div>
    </div>
  );
}

/** Modal "Issue Details" com resumo, anexos e ações (fechar, editar, excluir). */
export function IssueDetailsModal({ issue, onClose, onEdit, onDelete }: IssueDetailsModalProps) {
  if (!issue) return null;
  return (
    <Modal
      open
      onClose={onClose}
      title="Issue Details"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="pearl" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button size="sm" onClick={() => onEdit(issue)}>
            Edit Issue
          </Button>
          <Button size="sm" variant="secondary" onClick={() => onDelete(issue)}>
            Delete Issue
          </Button>
        </div>
      }
    >
      <div className="grid gap-5">
        <div className="flex items-start gap-3">
          <ToneBadge tone={issue.statusTone} variant="solid">
            {issue.status}
          </ToneBadge>
          <h4 className="font-ds-text text-ds-body-strong font-semibold text-ds-ink">
            {issue.id} — {issue.title}
          </h4>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Assignee">
            <span className="inline-flex items-center gap-2">
              <MemberAvatar name={issue.assignee} size="sm" />
              {issue.assignee}
            </span>
          </Field>
          <Field label="Created">{issue.created}</Field>
          <Field label={issue.dueLabel}>{issue.due}</Field>
        </div>
        <Field label="Tags">
          <span className="flex flex-wrap gap-1.5">
            {issue.tags.map((tag) => (
              <ToneBadge key={tag} tone="dark">
                {tag}
              </ToneBadge>
            ))}
          </span>
        </Field>
        {issue.description ? <Field label="Description">{issue.description}</Field> : null}
        <Field label={`Progress — ${issue.progress}% Complete`}>
          <ToneProgress value={issue.progress} tone={issue.statusTone} label={`${issue.id} progress`} />
        </Field>
        <p className="flex gap-4 font-ds-text text-ds-caption text-ds-ink-muted-48">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="tabler:message" className="size-4" />
            {issue.comments} comments
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="tabler:paperclip" className="size-4" />
            {issue.files} files
          </span>
        </p>
        {issue.attachments?.length ? (
          <Field label="Attachments">
            <ul className="grid gap-2">
              {issue.attachments.map((file) => (
                <li key={file} className="flex items-center justify-between rounded-ds-md border border-ds-hairline px-3 py-2">
                  <span className="inline-flex items-center gap-2">
                    <Icon name="tabler:file" className="size-4 text-ds-ink-muted-48" />
                    {file}
                  </span>
                  <a href="#apps-issue-tracker" className="inline-flex items-center gap-1 text-ds-primary hover:underline">
                    <Icon name="tabler:download" className="size-4" />
                    Download
                  </a>
                </li>
              ))}
            </ul>
          </Field>
        ) : null}
      </div>
    </Modal>
  );
}
