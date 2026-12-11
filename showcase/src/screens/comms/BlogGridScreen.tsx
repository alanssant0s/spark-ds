import { BLOG_GRID_POSTS } from "@/data/comms/blog";
import { PostCard } from "./blog/PostCard";

/** Masonry por CSS columns; `break-inside-avoid` mantém cada card inteiro em uma coluna. */
export default function BlogGridScreen() {
  return (
    <div className="columns-1 gap-5 md:columns-2 xl:columns-4">
      {BLOG_GRID_POSTS.map((post) => (
        <div key={post.id} className="mb-5 break-inside-avoid">
          <PostCard post={post} layout="grid" />
        </div>
      ))}
    </div>
  );
}
