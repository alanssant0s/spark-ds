import { useState, type FormEvent } from "react";
import { Radio, RadioGroup, TextField } from "@ds";
import type { SocialComment, SocialPost } from "@/data/comms/social";
import { CoverPlaceholder } from "../parts/CoverPlaceholder";
import { ToneButton } from "../parts/ToneButton";
import { UserAvatar } from "../parts/UserAvatar";
import { PostActions, PostHeader } from "./PostParts";
import { Icon } from "@/components/Icon";
import { Strong } from "../parts/Strong";

const BODY_CLASS = "px-5 pt-5";
const FOOTER_CLASS = "px-5 pb-2 pt-2.5";

function CommentItem({ comment, nested = false }: { comment: SocialComment; nested?: boolean }) {
  return (
    <div className={["flex", nested ? "mt-5" : ""].join(" ")}>
      <span className="me-2.5 shrink-0">
        <UserAvatar name={comment.author} size="sm" />
      </span>
      <div className="min-w-0 flex-1">
        <h5 className="mb-1.25 text-ds-body">
          <a href="#apps-social-feed" className="hover:text-ds-primary">
            {comment.author}
          </a>
          <small className="float-end font-normal text-ds-ink-muted-48">{comment.postedAgo}</small>
        </h5>
        {comment.text}
        <br />
        <a href="#apps-social-feed" className="mt-2.5 inline-flex items-center gap-1 text-ds-ink-muted-48">
          <Icon name="tabler:corner-up-left" /> Reply
        </a>
        {comment.replies?.map((reply) => (
          <CommentItem key={reply.id} comment={reply} nested />
        ))}
      </div>
    </div>
  );
}

function QuotePost({ post }: { post: Extract<SocialPost, { kind: "quote" }> }) {
  const [comments, setComments] = useState<SocialComment[]>(post.comments);
  const [draft, setDraft] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((current) => [...current, { id: `local-${current.length}`, author: "Miguel Alves", postedAgo: "just now", text }]);
    setDraft("");
  };

  return (
    <>
      <div className="px-5 pt-5">
        <PostHeader author={post.author} postedAgo={post.postedAgo} />
        <div className="mb-7.5 mt-5 text-center text-base italic">
          <Icon name="tabler:quote" className="text-xl" /> {post.quote}
        </div>
      </div>
      <div className="border-y border-dashed border-ds-hairline bg-ds-canvas-parchment/40 p-5">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
        <form onSubmit={submit} className="mt-5 flex items-start gap-2">
          <UserAvatar name="Miguel Alves" size="sm" />
          <TextField size="sm" className="w-full" aria-label="Add a comment" placeholder="Add a comment..." value={draft} onChange={(event) => setDraft(event.target.value)} />
        </form>
      </div>
      <div className="my-3 px-6">
        <PostActions likes={post.likes} />
      </div>
    </>
  );
}

function PollPost({ post }: { post: Extract<SocialPost, { kind: "poll" }> }) {
  const [choice, setChoice] = useState("");
  const [voted, setVoted] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (choice) setVoted(true);
  };
  return (
    <div className="p-5">
      <PostHeader author={post.author} postedAgo={post.postedAgo} />
      <h5 className="mb-5 mt-5 text-ds-body">{post.title}</h5>
      <p className="mb-4 text-ds-ink-muted-48">{post.text}</p>
      <form onSubmit={submit}>
        <RadioGroup name={`poll-${post.id}`} value={choice} onValueChange={setChoice}>
          {post.options.map((option) => (
            <Radio key={option} value={option} label={option} disabled={voted} />
          ))}
        </RadioGroup>
        <div className="mt-5 flex items-center gap-3">
          <ToneButton type="submit" tone="primary" size="sm" disabled={!choice || voted}>
            Submit Vote
          </ToneButton>
          {voted ? (
            <span role="status" className="text-ds-caption text-ds-success">
              Thanks for voting!
            </span>
          ) : null}
        </div>
      </form>
    </div>
  );
}

function EventPost({ post }: { post: Extract<SocialPost, { kind: "event" }> }) {
  const [interested, setInterested] = useState(false);
  return (
    <div className="p-5">
      <PostHeader author={post.author} postedAgo={post.postedAgo} />
      <h5 className="mb-3 mt-5 text-ds-body">
        {post.title}
        <Strong>{post.boldTitle}</Strong>
      </h5>
      <p className="mb-3 text-ds-ink-muted-48">{post.text}</p>
      <ul className="mb-5">
        {post.details.map((detail, index) => (
          <li key={detail.label} className={index < post.details.length - 1 ? "pb-3" : ""}>
            <Strong>{detail.label}</Strong> {detail.value}
          </li>
        ))}
      </ul>
      <div className="flex gap-2.5">
        <ToneButton tone="primary" look={interested ? "solid" : "outline"} size="sm" aria-pressed={interested} onClick={() => setInterested((current) => !current)}>
          <Icon name="tabler:bell" className="text-sm" />
          Interested
        </ToneButton>
        <ToneButton tone="primary" size="sm">
          <Icon name="tabler:user-plus" className="text-sm" />
          Join Now
        </ToneButton>
      </div>
    </div>
  );
}

/** Corpo de cada tipo de post do feed (mídia, citação, vídeo, enquete, evento ou texto). */
export function PostBody({ post }: { post: SocialPost }) {
  switch (post.kind) {
    case "media":
      return (
        <>
          <div className={BODY_CLASS}>
            <PostHeader author={post.author} postedAgo={post.postedAgo} avatarSize="md" />
            <p className="mb-4">{post.text}</p>
            <div className="grid grid-cols-2 gap-1.25">
              <CoverPlaceholder tone={post.media[0]} label="Tall image" className="rounded-ds-sm" />
              <div className="flex flex-col gap-1.25">
                <CoverPlaceholder tone={post.media[1]} label="Top right image" className="aspect-4/3 rounded-ds-sm" />
                <CoverPlaceholder tone={post.media[2]} label="Bottom right image" className="aspect-4/3 rounded-ds-sm" />
              </div>
            </div>
          </div>
          <div className={FOOTER_CLASS}>
            <PostActions defaultLiked />
          </div>
        </>
      );
    case "quote":
      return <QuotePost post={post} />;
    case "video":
      return (
        <>
          <div className={BODY_CLASS}>
            <PostHeader author={post.author} postedAgo={post.postedAgo} />
            <p className="mb-4">{post.text}</p>
            <div className="grid grid-cols-1 gap-1.25 md:grid-cols-2">
              {post.videos.map((tone, index) => (
                <div key={tone} className="aspect-video overflow-hidden rounded-ds-sm">
                  <CoverPlaceholder tone={tone} label={`Video ${index + 1}`} className="flex items-center justify-center">
                    <Icon name="tabler:player-play-filled" className="mx-auto size-10 text-ds-on-primary/90" />
                  </CoverPlaceholder>
                </div>
              ))}
            </div>
          </div>
          <div className={FOOTER_CLASS}>
            <PostActions defaultLiked />
          </div>
        </>
      );
    case "poll":
      return <PollPost post={post} />;
    case "event":
      return <EventPost post={post} />;
    case "text":
      return (
        <div className="p-5">
          <PostHeader author={post.author} postedAgo={post.postedAgo} />
          <p>{post.text}</p>
        </div>
      );
  }
}
