import type { ForumReply } from "@/data/comms/forum";
import { Icon } from "@/components/Icon";
import { UserAvatar } from "../parts/UserAvatar";

const REPLY_LINK_CLASS =
  "inline-flex items-center gap-1 rounded-ds-xs bg-ds-canvas-parchment px-1.5 py-1 text-[10.5px] font-semibold leading-normal text-ds-ink-muted-48 hover:text-ds-primary";

/** Resposta com respostas aninhadas (recursivo); o botão "Reply" é decorativo como no tema. */
export function ReplyItem({ reply, nested = false }: { reply: ForumReply; nested?: boolean }) {
  return (
    <div className={["flex gap-2.5", nested ? "mt-7.5" : ""].join(" ")}>
      <div className="shrink-0">
        <UserAvatar name={reply.author} size="sm" />
      </div>
      <div className="min-w-0">
        <h5 className="mb-1.25">
          {reply.author} <small className="text-ds-ink-muted-48">{reply.postedAt}</small>
        </h5>
        <p className="mb-2.5">
          {reply.link ? (
            <>
              {reply.link.before}
              <a href="#apps-forum-view" className="text-ds-primary underline">
                {reply.link.label}
              </a>
              {reply.link.after}
            </>
          ) : (
            reply.body
          )}
        </p>
        <a href="#apps-forum-post" className={REPLY_LINK_CLASS}>
          <Icon name="tabler:corner-up-left" className="text-base" />
          Reply
        </a>
        {reply.replies?.map((child) => (
          <ReplyItem key={child.id} reply={child} nested />
        ))}
      </div>
    </div>
  );
}
