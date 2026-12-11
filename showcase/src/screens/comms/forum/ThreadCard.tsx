import { Icon } from "@/components/Icon";
import type { ForumThread } from "@/data/comms/forum";
import { ToneBadge } from "../parts/ToneBadge";
import { UserAvatar } from "../parts/UserAvatar";

const numberFormat = new Intl.NumberFormat("en-US");

/** Cartão de tópico do fórum: categoria, título, resumo e linha de estatísticas. */
export function ThreadCard({ thread }: { thread: ForumThread }) {
  return (
    <article className="ds-card">
      <div className="p-5">
        <p className="mb-2.5 text-sm font-semibold uppercase text-ds-ink-muted-48">{thread.category}</p>
        <h4 className="mb-2.5 text-base">
          <a href="#apps-forum-post" className="hover:text-ds-primary">
            {thread.title}
          </a>
        </h4>
        <p className="text-ds-ink-muted-48">{thread.excerpt}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-3.75 text-ds-ink-muted-48">
        <div className="flex items-center gap-2.5">
          <UserAvatar name={thread.author} size="sm" shape="rounded" />
          <div>
            <a href="#apps-forum-post" className="font-semibold text-ds-ink">
              {thread.author}
            </a>
            <p className="text-xs">{thread.postedAgo}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.25">
          <Icon name="tabler:messages" />
          <a href="#apps-forum-post" className="hover:text-ds-primary">
            {`Answers: ${thread.answers}`}
          </a>
        </div>
        <div className="flex items-center gap-1.25">
          <Icon name="tabler:clock" />
          <span className="font-semibold">{`Ends in: ${thread.endsIn}`}</span>
        </div>
        <div className="flex items-center gap-1.25">
          <Icon name="tabler:users" />
          <a href="#apps-forum-post" className="hover:text-ds-primary">
            {`Votes: ${numberFormat.format(thread.votes)}`}
          </a>
        </div>
        <ToneBadge tone={thread.badge.tone}>{thread.badge.label}</ToneBadge>
      </div>
    </article>
  );
}
