import { useState, type ReactNode } from "react";
import { MemberAvatar } from "./MemberAvatar";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import { MEMBERS } from "@/data/work/members";
import type { ProjectFile } from "@/data/work/types";
import { FilterSelect } from "./FilterSelect";
import { FILE_ICON } from "./fileIcons";

export type DetailSidebarProps = {
  /** Título do bloco de status ("Status"). */
  statusOptions: readonly string[];
  initialStatus: string;
  /** Ids de `MEMBERS` exibidos em "Team Members". */
  teamIds: readonly string[];
  files: readonly ProjectFile[];
};

function SidebarSection({ title, children, className = "p-5" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("border-b border-dashed border-ds-hairline", className)}>
      <div className="mb-5 flex items-center justify-between">
        <h5 className="font-semibold text-ds-ink">{title}</h5>
        <button
          type="button"
          aria-label={`Add to ${title}`}
          className="inline-flex size-7.75 items-center justify-center rounded-ds-full bg-ds-surface-pearl text-ds-ink-muted-80 hover:text-ds-ink"
        >
          <Icon name="tabler:plus" className="size-4" />
        </button>
      </div>
      {children}
    </div>
  );
}

const SQUARE_BUTTON =
  "inline-flex size-7.75 items-center justify-center rounded-ds-xs border border-ds-hairline text-ds-ink-muted-48 hover:bg-ds-surface-pearl hover:text-ds-ink";

/** Barra lateral de projeto/tarefa: status, time e arquivos. */
export function DetailSidebar({ statusOptions, initialStatus, teamIds, files }: DetailSidebarProps) {
  const [status, setStatus] = useState(initialStatus);
  const team = MEMBERS.filter((member) => teamIds.includes(member.id));

  return (
    <div>
      <div className="border-b border-dashed border-ds-hairline p-5">
        <h5 className="mb-2.5 text-ds-ink">Status</h5>
        <FilterSelect
          icon="tabler:calendar-clock"
          placeholder="Status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
      </div>

      <SidebarSection title="Team Members:">
        <ul>
          {team.map((member) => (
            <li key={member.id} className="flex items-center justify-between pb-2.5">
              <div className="flex items-center gap-2.5 py-1.25">
                <MemberAvatar name={member.name} size="sm" />
                <div>
                  <h5 className="whitespace-nowrap text-ds-ink">{member.name}</h5>
                  <p className="font-ds-text text-[11px] text-ds-ink-muted-48">{member.role}</p>
                </div>
              </div>
              <button type="button" aria-label={`Message ${member.name}`} className={SQUARE_BUTTON}>
                <Icon name="tabler:message" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      </SidebarSection>

      <SidebarSection title="Files:" className="px-5 pt-5">
        <ul>
          {files.map((file) => (
            <li key={file.name} className="flex items-center justify-between pb-2.5">
              <div className="flex items-center gap-2.5 py-1.25">
                <span className="inline-flex size-9 items-center justify-center rounded-ds-xs bg-ds-surface-pearl text-ds-ink-muted-48">
                  <Icon name={FILE_ICON[file.kind]} className="size-4.5" />
                </span>
                <div>
                  <h5 className="whitespace-nowrap text-ds-ink">{file.name}</h5>
                  <p className="font-ds-text text-[11px] text-ds-ink-muted-48">{file.size}</p>
                </div>
              </div>
              <button type="button" aria-label={`Download ${file.name}`} className={SQUARE_BUTTON}>
                <Icon name="tabler:download" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-center gap-2.5 p-5 font-ds-text text-ds-body text-ds-ink">
          <strong className="font-semibold">Loading...</strong>
          <span aria-hidden className="size-4 animate-spin rounded-ds-full border-2 border-ds-danger border-t-transparent" />
        </div>
      </SidebarSection>
    </div>
  );
}
