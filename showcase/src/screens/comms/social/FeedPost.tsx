import type { SocialPost } from "@/data/comms/social";
import { PostBody } from "./PostBody";

/** Um item do feed: moldura do cartão + corpo conforme o tipo do post. */
export function FeedPost({ post }: { post: SocialPost }) {
  return (
    <article className="overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas">
      <PostBody post={post} />
    </article>
  );
}
