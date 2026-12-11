import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { BLOG_LIST_POSTS } from "@/data/comms/blog";
import { BlogSidebar } from "./blog/BlogSidebar";
import { PostCard } from "./blog/PostCard";
import { RoundPager } from "./parts/RoundPager";
import { toneButtonClass } from "./parts/ToneButton";

/** Páginas exibidas no paginador do tema (com elipse). */
const PAGER_ITEMS: Array<number | "gap"> = [1, 2, 3, "gap", 5, 6];
const TOTAL_PAGES = 6;

export default function BlogListScreen() {
  const [page, setPage] = useState(1);
  return (
    <Card bodyClassName="p-7.5">
      <div className="grid gap-5 xl:grid-cols-3 lg:gap-15">
        <div className="flex flex-col gap-5 xl:col-span-2">
          {BLOG_LIST_POSTS.map((post) => (
            <PostCard key={post.id} post={post} layout="list" />
          ))}
          <RoundPager page={page} totalPages={TOTAL_PAGES} items={PAGER_ITEMS} onPageChange={setPage} />
        </div>
        <div className="flex flex-col gap-12 md:gap-15">
          <a href="#apps-blog-add" className={toneButtonClass({ tone: "primary", size: "lg", block: true })}>
            <Icon name="tabler:circle-dashed-plus" /> Add New Article
          </a>
          <BlogSidebar variant="list" />
        </div>
      </div>
    </Card>
  );
}
