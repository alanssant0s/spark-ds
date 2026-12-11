import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { InitialsAvatar } from "../../pages/parts/InitialsAvatar";
import type { MasonryPost } from "@/data/plugins/masonry";

const POST_HREF = "#plugins-masonry";

function PostFooter({ author }: { author: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-3.75">
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={author} className="size-6 text-[10px]" />
        <h5 className="text-sm leading-normal font-medium text-nowrap text-ds-ink">
          <a href={POST_HREF} className="hover:text-ds-primary">
            {author}
          </a>
        </h5>
      </div>
      <a
        href={POST_HREF}
        className="flex items-center gap-1 font-semibold text-nowrap text-ds-primary hover:text-ds-primary-focus"
      >
        Read more <Icon name="tabler:arrow-right" />
      </a>
    </div>
  );
}

function TagLink({ children }: { children: string }) {
  return (
    <a
      href={POST_HREF}
      className="inline-block border border-ds-hairline px-[0.8em] py-0.5 text-[10.5px] leading-normal font-semibold text-ds-ink"
    >
      {children}
    </a>
  );
}

/** Cartão de post do Masonry: artigo com tags ou citação. */
export function MasonryCard({ post }: { post: MasonryPost }) {
  return (
    <Card flush>
      <div className="p-5">
        {post.kind === "article" ? (
          <>
            <h6 className="mb-2.5 text-base">
              <a href={POST_HREF} className="hover:text-ds-primary">
                {post.title}
              </a>
            </h6>
            <p className="mb-5 text-ds-ink-muted-48">{post.excerpt}</p>
            <div className="flex flex-wrap gap-1">
              {post.tags.map((tag) => (
                <TagLink key={tag}>{tag}</TagLink>
              ))}
            </div>
          </>
        ) : (
          <>
            <blockquote>
              <p className="text-lg">{post.quote}</p>
            </blockquote>
            <figcaption className="text-ds-ink-muted-48">
              {post.source} <cite title={post.sourceTitle}>{post.sourceTitle}</cite>
            </figcaption>
          </>
        )}
      </div>
      <PostFooter author={post.author} />
    </Card>
  );
}
