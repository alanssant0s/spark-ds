import { useState } from "react";
import { FORUM_THREADS } from "@/data/comms/forum";
import { ForumSidebar } from "./forum/ForumSidebar";
import { ThreadCard } from "./forum/ThreadCard";
import { RoundPager } from "./parts/RoundPager";

const TOTAL_PAGES = 5;

export default function ForumViewScreen() {
  const [page, setPage] = useState(1);
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
      <div className="lg:col-span-3">
        <div className="flex flex-col gap-1.25">
          {FORUM_THREADS.map((thread) => (
            <ThreadCard key={thread.id} thread={thread} />
          ))}
        </div>
        <div className="mt-5">
          <RoundPager page={page} totalPages={TOTAL_PAGES} onPageChange={setPage} guillemets />
        </div>
      </div>
      <ForumSidebar />
    </div>
  );
}
