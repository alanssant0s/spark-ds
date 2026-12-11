import { Icon } from "@/components/Icon";
import type { BlogPost } from "@/data/comms/blog";
import { CoverPlaceholder } from "../parts/CoverPlaceholder";
import { ToneBadge } from "../parts/ToneBadge";
import { UserAvatar } from "../parts/UserAvatar";
import { PostMeta } from "./PostMeta";

export type PostCardProps = {
  post: BlogPost;
  /** `list` = capa à esquerda; `grid` = capa no topo (ou sem capa). */
  layout: "list" | "grid";
};

const TAG_GAP_CLASS = "gap-1";

function TagChips({ tags, onDark }: { tags: readonly string[]; onDark: boolean }) {
  return (
    <div className={["flex flex-wrap", TAG_GAP_CLASS].join(" ")}>
      {tags.map((tag) => (
        <a
          key={tag}
          href="#apps-blog-list"
          className={[
            "inline-flex items-center rounded-ds-xs border px-[0.8em] py-0.5 text-[10.5px] font-semibold leading-normal",
            onDark ? "border-ds-on-primary/25 text-ds-on-primary" : "border-ds-hairline text-ds-ink",
          ].join(" ")}
        >
          {tag}
        </a>
      ))}
    </div>
  );
}

type PostFooterProps = { post: BlogPost; onDark: boolean; bordered: boolean; layout: PostCardProps["layout"] };

function PostFooter({ post, onDark, bordered, layout }: PostFooterProps) {
  const isList = layout === "list";
  return (
    <div
      className={[
        "flex flex-wrap items-center justify-between gap-3 px-5 py-3.75",
        bordered ? "border-t border-ds-hairline" : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-2.5">
        <UserAvatar name={post.author} size="xs" />
        <h5 className={isList ? "font-bold" : "text-sm"}>
          <a href="#apps-blog-article" className={onDark ? "text-ds-on-primary" : "hover:text-ds-primary"}>
            {post.author}
          </a>
        </h5>
      </div>
      <a
        href="#apps-blog-article"
        className={["flex items-center gap-1.25 font-semibold", onDark ? "text-ds-on-primary" : "text-ds-primary"].join(" ")}
      >
        Read more <Icon name="tabler:arrow-right" />
      </a>
    </div>
  );
}

/** Card de post do blog nas variantes lista (horizontal) e grid (vertical). */
export function PostCard({ post, layout }: PostCardProps) {
  const onDark = Boolean(post.highlighted);
  const isList = layout === "list";
  const categoryBadge = (
    <ToneBadge label tone={post.categoryTone}>
      {post.category}
    </ToneBadge>
  );

  const body = (
    <div className="p-5">
      {!isList && post.cover === null ? (
        <div className="mb-5">
          {onDark ? (
            <ToneBadge label tone="light" className="bg-ds-on-primary/25 text-ds-on-primary">
              {post.category}
            </ToneBadge>
          ) : (
            categoryBadge
          )}
        </div>
      ) : null}
      <h6 className="mb-2.5">
        <a href="#apps-blog-article" className={["text-base", onDark ? "text-ds-on-primary" : "hover:text-ds-primary"].join(" ")}>
          {post.title}
        </a>
      </h6>
      <p className={["mb-5", onDark ? "text-ds-on-primary/50" : "text-ds-ink-muted-48"].join(" ")}>{post.excerpt}</p>
      <TagChips tags={post.tags} onDark={onDark} />
      <PostMeta date={post.date} comments={post.comments} views={post.views} className={["mt-5", onDark ? "text-ds-on-primary/50" : ""].join(" ")} />
    </div>
  );

  if (isList) {
    return (
      <article className="ds-card overflow-hidden border border-ds-hairline">
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="relative min-h-48 overflow-hidden md:rounded-s-ds-md">
            {post.cover ? <CoverPlaceholder tone={post.cover} label={post.title} /> : null}
            <span className="absolute start-5 top-5">{categoryBadge}</span>
          </div>
          <div className="flex flex-col md:col-span-2">
            <div className="flex-1">{body}</div>
            <PostFooter post={post} onDark={false} bordered layout="list" />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={[
        "ds-card overflow-hidden",
        onDark ? "bg-linear-to-b from-ds-on-primary/30 to-ds-on-primary/0 bg-ds-primary!" : "",
      ].join(" ")}
    >
      {post.cover ? (
        <div className="relative h-45 overflow-hidden rounded-t-ds-md">
          <CoverPlaceholder tone={post.cover} label={post.title} />
          <span className="absolute start-6 top-6">{categoryBadge}</span>
        </div>
      ) : null}
      {body}
      <PostFooter post={post} onDark={onDark} bordered={false} layout="grid" />
    </article>
  );
}
