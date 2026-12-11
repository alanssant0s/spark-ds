import { useState, type FormEvent } from "react";
import { Card, TextArea } from "@ds";
import {
  FORUM_POST_PARAGRAPHS,
  FORUM_REFERENCE_YEAR,
  FORUM_REPLIES,
  FORUM_REPLY_TOTAL,
  FORUM_THREADS,
} from "@/data/comms/forum";
import { ForumSidebar } from "./forum/ForumSidebar";
import { ReplyItem } from "./forum/ReplyItem";
import { RoundPager } from "./parts/RoundPager";
import { TEXT_2XS_CLASS } from "./parts/typography";
import { ToneButton } from "./parts/ToneButton";
import { UserAvatar } from "./parts/UserAvatar";
import { Icon } from "@/components/Icon";

const TOTAL_PAGES = 5;
const CURRENT_PAGE = 2;
const THREAD = FORUM_THREADS[0];

export default function ForumPostScreen() {
  const [page, setPage] = useState(CURRENT_PAGE);
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    setNotice("Reply submitted (demo only).");
    setDraft("");
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
      <div className="lg:col-span-3">
        <Card>
          <p className="my-2.5 text-center font-semibold uppercase text-ds-ink-muted-48">{`#${THREAD.category}`}</p>
          <h4 className="mb-5 text-center text-xl">
            {`What's the best JavaScript framework in ${FORUM_REFERENCE_YEAR}?`}
          </h4>
          {FORUM_POST_PARAGRAPHS.map((paragraph, index) => (
            <p key={paragraph} className={index < FORUM_POST_PARAGRAPHS.length - 1 ? "mb-4" : ""}>
              {paragraph}
            </p>
          ))}

          <div className="mt-7.5 flex flex-wrap justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <UserAvatar name={THREAD.author} size="sm" shape="rounded" />
              <div>
                <a href="#apps-forum-post" className="block font-semibold hover:text-ds-primary">
                  {THREAD.author}
                </a>
                <span className={`${TEXT_2XS_CLASS} text-ds-ink-muted-48`}>{THREAD.postedAgo}</span>
              </div>
            </div>
            <span className="flex items-center gap-1.25 text-ds-ink-muted-48">
              <Icon name="tabler:messages" />
              <a href="#apps-forum-post" className="hover:text-ds-primary">
                {`Answers: ${THREAD.answers}`}
              </a>
            </span>
            <span className="flex items-center gap-1.25 text-ds-ink-muted-48">
              <Icon name="tabler:clock" /> {`Ends in: ${THREAD.endsIn}`}
            </span>
            <span className="flex items-center gap-1.25 text-ds-ink-muted-48">
              <Icon name="tabler:users" /> {`Votes: ${THREAD.votes}`}
            </span>
          </div>

          <hr className="my-5 border-b border-dashed border-ds-hairline" />

          <form onSubmit={handleSubmit} className="mb-5">
            <div className="mb-5">
              <TextArea
                aria-label="Your message"
                rows={4}
                placeholder="Enter your messages..."
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
            </div>
            <div className="text-end">
              <ToneButton type="submit" tone="secondary">
                Submit
                <Icon name="tabler:send-2" />
              </ToneButton>
            </div>
            {notice ? (
              <p role="status" className="mt-2 text-end text-ds-caption text-ds-success">
                {notice}
              </p>
            ) : null}
          </form>

          <h4 className="mb-2 text-lg">{`Replies(${FORUM_REPLY_TOTAL})`}</h4>
          <hr className="my-5 border-b border-dashed border-ds-hairline" />

          {FORUM_REPLIES.map((reply) => (
            <div key={reply.id} className="mb-2.5 rounded-ds-xs border border-dashed border-ds-hairline p-5">
              <ReplyItem reply={reply} />
            </div>
          ))}

          <div className="mt-5">
            <RoundPager page={page} totalPages={TOTAL_PAGES} onPageChange={setPage} />
          </div>
        </Card>
      </div>
      <ForumSidebar />
    </div>
  );
}
