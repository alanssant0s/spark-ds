import { Button, TextArea } from "@ds";
import { MemberAvatar } from "./MemberAvatar";
import { Icon } from "@/components/Icon";
import type { CommentNode } from "@/data/work/types";
import { PagerButton } from "./NumberedPager";
import { ToneBadge } from "./ToneBadge";

const REPLY_INDENT = "mt-7.5";

function CommentBody({ comment }: { comment: CommentNode }) {
  return (
    <div className="min-w-0">
      <h5 className="mb-1.25 text-ds-ink">
        {comment.author}{" "}
        <small className="text-ds-ink-muted-48">{comment.postedAt}</small>
      </h5>
      <p className="mb-2.5 font-ds-text text-ds-body text-ds-ink">
        {comment.linkLabel ? (
          <>
            The{" "}
            <a href="#apps-projects-details" className="text-ds-primary underline">
              {comment.linkLabel}
            </a>{" "}
          </>
        ) : null}
        {comment.body}
      </p>
      <button type="button" className="cursor-pointer border-0 bg-transparent p-0 hover:opacity-80">
        <ToneBadge tone="dark">
          <Icon name="tabler:corner-up-left" className="size-4" />
          Reply
        </ToneBadge>
      </button>
    </div>
  );
}

function CommentItem({ comment }: { comment: CommentNode }) {
  return (
    <div className="flex gap-2.5">
      <MemberAvatar name={comment.author} size="sm" className="shrink-0" />
      <div className="min-w-0 flex-1">
        <CommentBody comment={comment} />
        {comment.replies?.map((reply) => (
          <div key={reply.id} className={REPLY_INDENT}>
            <CommentItem comment={reply} />
          </div>
        ))}
      </div>
    </div>
  );
}

export type CommentThreadProps = {
  comments: readonly CommentNode[];
  /** Total exibido em "Comments (15)". */
  total: number;
  /** Rótulos do pager decorativo ("prev"/"next" viram setas). */
  pages?: readonly string[];
  /** Botões do pager com 34px em vez de 37px. */
  compactPager?: boolean;
};

const DEFAULT_PAGES = ["prev", "1", "2", "3", "...", "5", "next"] as const;

type PagerLabel = string;
const ACTIVE_PAGE = "1";
const PAGER_ICON: Partial<Record<PagerLabel, string>> = { prev: "tabler:chevron-left", next: "tabler:chevron-right" };
const PAGER_ARIA: Partial<Record<PagerLabel, string>> = { prev: "Previous", next: "Next" };

/** Caixa de novo comentário, lista de comentários aninhados e pager decorativo. */
export function CommentThread({ comments, total, pages = DEFAULT_PAGES, compactPager = false }: CommentThreadProps) {
  return (
    <div>
      <div className="mb-5">
        <TextArea aria-label="Enter your messages" placeholder="Enter your messages..." rows={4} className="mb-5" />
        <div className="text-end">
          <Button size="sm" className="bg-ds-secondary! hover:bg-ds-secondary!">
            Comment <Icon name="tabler:send-2" className="ms-1.5 inline size-4" />
          </Button>
        </div>
      </div>

      <h4 className="mb-5 text-[15px] text-ds-ink">{`Comments (${total})`}</h4>

      <div className="mb-5 space-y-2.5">
        {comments.map((comment) => (
          <div key={comment.id} className="rounded-ds-xs border border-dashed border-ds-hairline p-5">
            <CommentItem comment={comment} />
          </div>
        ))}
      </div>

      <nav aria-label="Comments pages" className="flex items-center justify-center gap-1.5">
        {pages.map((label) => (
          <PagerButton key={label} active={label === ACTIVE_PAGE} label={PAGER_ARIA[label]} size={compactPager ? "sm" : "md"}>
            {PAGER_ICON[label] ? <Icon name={PAGER_ICON[label]} className="size-4" /> : label}
          </PagerButton>
        ))}
      </nav>
    </div>
  );
}
