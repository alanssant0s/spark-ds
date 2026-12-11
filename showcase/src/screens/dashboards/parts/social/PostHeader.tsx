import type { PostAuthor } from "@/data/dashboards/social";
import { CardMenu } from "../CardMenu";
import { UserAvatar } from "../UserAvatar";

export type PostHeaderProps = {
  author: PostAuthor;
  menu: { id: string; label: string }[];
  className?: string;
};

/** Cabeçalho de publicação: avatar, autor, horário e menu de opções. */
export function PostHeader({ author, menu, className = "mb-3" }: PostHeaderProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <UserAvatar name={author.name} size="md" className="size-9!" />
      <div className="min-w-0 flex-1">
        <h5 className="m-0 font-ds-secondary text-sm leading-normal font-semibold text-ds-ink">{author.name}</h5>
        <p className="m-0 text-xs text-ds-ink-muted-48">{author.postedAt}</p>
      </div>
      {menu.length > 0 ? <CardMenu items={menu} label={`${author.name} post options`} /> : null}
    </div>
  );
}
