import { useState } from "react";
import { DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import { SOCIAL_POST_MENU, type SocialPost } from "@/data/comms/social";
import { IconTipButton } from "../parts/IconTipButton";
import { UserAvatar } from "../parts/UserAvatar";

const noop = () => undefined;
const POST_MENU_ITEMS = SOCIAL_POST_MENU.map((label) => ({ id: label, label, onSelect: noop }));

const ACTION_CLASS =
  "inline-flex h-8.25 cursor-pointer items-center gap-2 rounded-ds-sm px-3 text-sm font-medium text-ds-ink-muted-48 transition-colors hover:text-ds-primary";

export type PostActionsProps = {
  /** Quando definido, o rótulo vira "Likes(N)" em vez de "Like". */
  likes?: number;
  /** Estado inicial do like (o Spark entrega alguns posts já curtidos). */
  defaultLiked?: boolean;
};

/**
 * Barra "Reply · Like · Share"; o like alterna localmente entre "Like" e "Liked!".
 * Com `likes` (variante do post de citação) o Spark usa gap menor e "Share" sem ícone.
 */
export function PostActions({ likes, defaultLiked = false }: PostActionsProps) {
  const [liked, setLiked] = useState(defaultLiked);
  const likeLabel = liked ? "Liked!" : likes === undefined ? "Like" : `Likes(${likes})`;
  return (
    <div className="flex flex-wrap items-center">
      <button type="button" className={ACTION_CLASS}>
        <Icon name="tabler:corner-up-left" /> Reply
      </button>
      <button type="button" aria-pressed={liked} onClick={() => setLiked((current) => !current)} className={ACTION_CLASS}>
        <span className={["inline-flex items-center px-1.5", likes === undefined ? "gap-1.25" : "gap-1"].join(" ")}>
          <Icon name={liked ? "tabler:heart-filled" : "tabler:heart"} className={liked ? "text-ds-danger" : "text-ds-ink-muted-48"} /> {likeLabel}
        </span>
      </button>
      <button type="button" className={ACTION_CLASS}>
        {likes === undefined ? <Icon name="tabler:share" /> : null} Share
      </button>
    </div>
  );
}

export type PostHeaderProps = { author: string; postedAgo: string; avatarSize?: "sm" | "md" };

/** Cabeçalho do post: avatar, autor, horário e menu de ações. */
export function PostHeader({ author, postedAgo, avatarSize = "sm" }: PostHeaderProps) {
  return (
    <div className="mb-2.5 flex items-center gap-2.5">
      <UserAvatar name={author} size={avatarSize} />
      <div className="min-w-0 flex-1">
        <h5 className="text-ds-body">
          <a href="#apps-social-feed" className="hover:text-ds-primary">
            {author}
          </a>
        </h5>
        <p className="text-ds-ink-muted-48">
          <small>{postedAgo}</small>
        </p>
      </div>
      <DropdownMenu align="right" items={POST_MENU_ITEMS} trigger={<IconTipButton icon="tabler:dots-vertical" label="Post actions" look="plain" />} />
    </div>
  );
}
