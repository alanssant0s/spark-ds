import { Icon } from "@/components/Icon";
import type { Issue } from "@/data/work/issues";
import { RowActions } from "./RowActions";
import { SmallAvatar } from "./SmallAvatar";
import { ToneBadge } from "./ToneBadge";
import { ToneProgress } from "./ToneProgress";

export type IssueRowProps = {
  issue: Issue;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

const CELL = "px-2.5 py-3 align-middle first:pl-4.5 last:pr-4.5";
const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;

function Counter({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon name={icon} className="size-3.5 shrink-0 text-ds-ink-muted-48" />
      {label}
    </div>
  );
}

function DateLine({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <p className="flex items-center gap-1 whitespace-nowrap">
      <Icon name={icon} className="size-3.5 shrink-0" />
      <span className="font-semibold">{label}</span>
      {value}
    </p>
  );
}

/** Linha da lista de issues (sem cabeçalho, como no tema). */
export function IssueRow({ issue, onView, onEdit, onDelete }: IssueRowProps) {
  return (
    <tr className="border-b border-ds-surface-pearl font-ds-text text-ds-body text-ds-ink last:border-b-0 hover:bg-ds-surface-pearl/45">
      <td className={CELL}>
        <ToneBadge tone={issue.statusTone} variant="solid" label wrap className="inline text-[11px]">
          {issue.status}
        </ToneBadge>
      </td>
      <td className={CELL}>
        <button type="button" onClick={onView} className="cursor-pointer font-semibold uppercase hover:text-ds-primary">
          {issue.id}
        </button>
        <p className="text-ds-ink-muted-48">{issue.title}</p>
      </td>
      <td className={CELL}>
        <div className="flex items-center gap-2.5">
          <SmallAvatar name={issue.assignee} />
          <h5 className="text-ds-ink">{issue.assignee}</h5>
        </div>
      </td>
      <td className={CELL}>
        <DateLine icon="tabler:calendar" label="Created:" value={issue.created} />
        <DateLine icon="tabler:clock" label={`${issue.dueLabel}:`} value={issue.due} />
      </td>
      <td className={CELL}>
        <div className="flex items-center gap-0.75">
          {issue.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center justify-center rounded-none border border-ds-hairline px-[0.8em] py-0.5 text-[10.5px] font-semibold leading-normal">
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td className={CELL}>
        <ToneProgress value={issue.progress} tone={issue.statusTone} label={`${issue.id} progress`} />
        <small className="text-ds-fine-print text-ds-ink-muted-48">{`${issue.progress}% Complete`}</small>
      </td>
      <td className={CELL}>
        <Counter icon="tabler:message-circle" label={plural(issue.comments, "comment")} />
      </td>
      <td className={CELL}>
        <Counter icon="tabler:paperclip" label={plural(issue.files, "file")} />
      </td>
      <td className={CELL}>
        <RowActions subject={issue.id} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      </td>
    </tr>
  );
}
