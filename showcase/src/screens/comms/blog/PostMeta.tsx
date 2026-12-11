import { Icon } from "@/components/Icon";
import { TEXT_MD_CLASS } from "../parts/typography";
import type { BlogPost } from "@/data/comms/blog";

export type PostMetaProps = Pick<BlogPost, "date" | "comments" | "views"> & { className?: string };

const numberFormat = new Intl.NumberFormat("en-US");

/** Linha "data · comentários · visualizações" dos posts. */
export function PostMeta({ date, comments, views, className }: PostMetaProps) {
  return (
    <p className={["flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ds-ink-muted-48", className].filter(Boolean).join(" ")}>
      <span className="flex items-center gap-1.25">
        <Icon name="tabler:calendar" className={TEXT_MD_CLASS} /> {date}
      </span>
      <span className="flex items-center gap-1.25">
        <Icon name="tabler:message-circle" className={TEXT_MD_CLASS} /> {comments}
      </span>
      <span className="flex items-center gap-1.25">
        <Icon name="tabler:eye" className={TEXT_MD_CLASS} /> {numberFormat.format(views)}
      </span>
    </p>
  );
}
