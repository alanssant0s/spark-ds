import { useState, type ReactNode } from "react";
import { TextArea, TextField } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { PROFILE_POSTS, type TimelinePost, type TimelineReply } from "@/data/crm/profile";
import { BigAvatar } from "../BigAvatar";
import { ToneButton } from "../ToneButton";

const COMPOSER_ACTIONS = [
  { icon: "tabler:user", label: "Tag someone" },
  { icon: "tabler:map-pin", label: "Add location" },
  { icon: "tabler:camera", label: "Add photo" },
  { icon: "tabler:mood-smile", label: "Add emoji" },
] as const;

const VIDEO_PLACEHOLDERS = 2;
const POSTER_USER_PHOTO = "user-3";

function ActionLink({ icon, children, active, onClick }: { icon: string; children: ReactNode; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent px-3 py-1 font-ds-text text-sm font-medium text-ds-ink-muted-48 hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
    >
      <Icon name={icon} className={cn("size-4", active && "text-ds-danger")} />
      {children}
    </button>
  );
}

function Reply({ reply, children }: { reply: TimelineReply; children?: ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <BigAvatar name={reply.author} photo={reply.photo} size="md" className="size-9" />
      <div className="w-full">
        <h5 className="mb-1 font-ds-text text-ds-caption font-semibold">
          {reply.author} <small className="ml-1 font-normal text-ds-ink-muted-48">{reply.age}</small>
        </h5>
        <p className="font-ds-text text-ds-caption text-ds-ink-muted-80">{reply.text}</p>
        {children}
      </div>
    </div>
  );
}

function PostBody({ post }: { post: TimelinePost }) {
  if (post.kind === "quote") {
    return (
      <div className="my-5 text-center text-lg italic">
        <Icon name="tabler:quote" className="mr-1 inline size-5 align-text-bottom" />
        {post.text}
      </div>
    );
  }
  return (
    <>
      <p className="mb-4 font-ds-text text-ds-caption">{post.text}</p>
      {post.kind === "text" && post.thumbnails ? (
        <div className="flex flex-wrap items-center gap-3">
          {Array.from({ length: post.thumbnails }, (_, index) => (
            <img
              key={index}
              src={`${import.meta.env.BASE_URL}images/stock/small-${index + 1}.jpg`}
              alt=""
              className="h-15 w-24 rounded-ds-xs object-cover"
            />
          ))}
        </div>
      ) : null}
      {post.kind === "video" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: VIDEO_PLACEHOLDERS }, (_, index) => (
            <div key={index} className="flex aspect-video items-center justify-center rounded-ds-lg bg-ds-canvas-parchment text-ds-ink-muted-48" aria-label="Video preview">
              <Icon name="tabler:player-play" className="size-8" />
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}

function PostCard({ post }: { post: TimelinePost }) {
  const [liked, setLiked] = useState(false);
  const [first, second] = post.replies ?? [];

  return (
    <article className="mb-4 rounded-ds-sm border border-dashed border-ds-hairline p-3">
      <div className="mb-3 flex items-center gap-3">
        <BigAvatar name={post.author} photo={post.photo} size="md" className="size-9" />
        <div>
          <h5>{post.author}</h5>
          <small className="text-ds-ink-muted-48">{post.age}</small>
        </div>
      </div>
      <PostBody post={post} />
      {post.replies ? (
        <div className="-mx-3 border-y border-dashed border-ds-hairline bg-ds-canvas-parchment/40 p-3">
          {first ? (
            <Reply reply={first}>
              <ActionLink icon="tabler:corner-up-left">Reply</ActionLink>
              {second ? (
                <div className="mt-4">
                  <Reply reply={second} />
                </div>
              ) : null}
            </Reply>
          ) : null}
          <div className="mt-3 flex items-start gap-2">
            <BigAvatar name="Miguel Alves" photo={POSTER_USER_PHOTO} size="md" className="size-9" />
            <TextField size="sm" aria-label="Add a comment" placeholder="Add a comment..." className="w-full" />
          </div>
        </div>
      ) : null}
      <div className="mt-3 flex items-center">
        <ActionLink icon="tabler:corner-up-left">Reply</ActionLink>
        <ActionLink icon={liked ? "tabler:heart-filled" : "tabler:heart"} active={liked} onClick={() => setLiked((current) => !current)}>
          {liked ? "Liked!" : post.likes ? `Likes(${post.likes})` : "Like"}
        </ActionLink>
        <ActionLink icon="tabler:share">Share</ActionLink>
      </div>
    </article>
  );
}

/** Aba "Timeline": caixa de publicação e feed de posts (texto, citação com respostas e vídeos). */
export function ProfileTimeline() {
  const [draft, setDraft] = useState("");

  return (
    <div>
      <form
        className="mb-5"
        onSubmit={(event) => {
          event.preventDefault();
          setDraft("");
        }}
      >
        <TextArea rows={3} aria-label="Write something" placeholder="Write something..." value={draft} onChange={(event) => setDraft(event.target.value)} />
        <div className="flex items-center justify-between py-3">
          <div className="flex gap-1.5">
            {COMPOSER_ACTIONS.map((action) => (
              <button
                key={action.icon}
                type="button"
                aria-label={action.label}
                className="inline-flex size-7.5 cursor-pointer items-center justify-center rounded-ds-xs border-0 bg-ds-surface-pearl text-ds-ink hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
              >
                <Icon name={action.icon} className="size-4" />
              </button>
            ))}
          </div>
          <ToneButton tone="dark" size="sm" type="submit">
            Post
          </ToneButton>
        </div>
      </form>
      {PROFILE_POSTS.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
      <p className="flex items-center justify-center gap-3 p-6 font-ds-text text-ds-caption-strong font-semibold" role="status">
        Loading...
        <Icon name="tabler:loader-2" className="size-4 animate-spin text-ds-danger" />
      </p>
    </div>
  );
}
