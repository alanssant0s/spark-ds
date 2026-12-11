import { MemberAvatar } from "./MemberAvatar";
import { Icon } from "@/components/Icon";
import type { ActivityEntry } from "@/data/work/types";

/** Feed de atividade recente (avatar, texto, data longa e tempo relativo). */
export function ActivityFeed({ entries }: { entries: readonly ActivityEntry[] }) {
  return (
    <div>
      {entries.map((entry, index) => (
        <div
          key={entry.id}
          className={`flex gap-2.5 border-b border-dashed border-ds-hairline ${index === 0 ? "pb-5" : "py-5"}`}
        >
          <MemberAvatar name={entry.author} size="sm" className="shrink-0" />
          <div className="min-w-0 flex-1 font-ds-text text-ds-caption text-ds-ink-muted-48">
            <span className="font-medium text-ds-ink">{entry.author}</span> {entry.text}
            <p className="mt-0.5 font-ds-text text-ds-fine-print text-ds-ink-muted-48">{entry.when}</p>
            {entry.linkLabel ? (
              <a href="#apps-projects-activity" className="mt-2.5 inline-flex items-center gap-1 text-ds-primary">
                <Icon name="tabler:link" className="size-4" />
                {entry.linkLabel}
              </a>
            ) : null}
            {entry.quote ? (
              <div className="mt-2.5 bg-ds-canvas-parchment px-5 py-2.5 text-ds-ink">{entry.quote}</div>
            ) : null}
          </div>
          <p className="shrink-0 font-ds-text text-ds-fine-print text-ds-ink-muted-48">{entry.relative}</p>
        </div>
      ))}
      <div className="flex items-center justify-center gap-2.5 p-3 font-ds-text text-ds-caption text-ds-ink-muted-48">
        <strong>Loading...</strong>
        <span aria-hidden className="size-4 animate-spin rounded-ds-full border-2 border-ds-danger border-t-transparent" />
      </div>
    </div>
  );
}
