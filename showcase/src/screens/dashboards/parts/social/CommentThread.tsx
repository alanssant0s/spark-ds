import { TextField } from "@ds";
import { Icon } from "@/components/Icon";
import type { PostComment } from "@/data/dashboards/social";
import { UserAvatar } from "../UserAvatar";

function CommentItem({ comment, nested }: { comment: PostComment; nested?: boolean }) {
  return (
    <div className={`flex items-start ${nested ? "mt-5" : ""}`}>
      <UserAvatar name={comment.author} size="sm" className="me-2.5 shrink-0" />
      <div className="w-full min-w-0">
        <h5 className="mb-1.25 font-ds-secondary leading-normal font-medium text-ds-ink">
          {comment.author}
          <small className="float-end text-xs font-normal text-ds-ink-muted-48">{comment.postedAt}</small>
        </h5>
        {comment.text}
        <br />
        <span className="mt-2 inline-block text-ds-ink-muted-48">
          <Icon name="tabler:corner-up-left" className="inline-block align-middle" /> Reply
        </span>
        {comment.replies?.map((reply) => (
          <CommentItem key={reply.id} comment={reply} nested />
        ))}
      </div>
    </div>
  );
}

export type CommentThreadProps = {
  comments: PostComment[];
  placeholder: string;
  /** Nome de quem comenta (avatar do campo de resposta). */
  viewer?: string;
};

/** Faixa de comentários com respostas aninhadas e campo para novo comentário. */
export function CommentThread({ comments, placeholder, viewer = "Miguel Alves" }: CommentThreadProps) {
  return (
    <div className="border-y border-dashed border-ds-hairline bg-ds-surface-pearl/20 p-5">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}
      <div className="mt-5 flex items-start">
        <UserAvatar name={viewer} size="sm" className="me-2.5 shrink-0" />
        <TextField size="sm" aria-label={placeholder} placeholder={placeholder} className="w-full" />
      </div>
    </div>
  );
}
