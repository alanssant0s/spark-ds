import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Strong } from "../parts/Strong";

export type ArticleFeedbackProps = { yes: number; total: number };

type Vote = "yes" | "no" | null;

const VOTE_BASE = "inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-ds-fine-print font-medium transition-colors";

/** "Was this article helpful?" com voto exclusivo Yes/No que atualiza a contagem. */
export function ArticleFeedback({ yes, total }: ArticleFeedbackProps) {
  const [vote, setVote] = useState<Vote>(null);
  const yesCount = yes + (vote === "yes" ? 1 : 0);
  const totalCount = total + (vote ? 1 : 0);

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-3 rounded-ds-sm border border-ds-hairline bg-ds-canvas-parchment/40 p-5 text-center md:mt-15 md:justify-between md:gap-0">
      <h5 className="text-ds-body">Was this article helpful?</h5>
      <p>
        <Strong>{yesCount}</Strong> out of <Strong>{totalCount}</Strong> found this helpful
      </p>
      <div className="flex" role="group" aria-label="Article feedback">
        <button
          type="button"
          aria-pressed={vote === "yes"}
          onClick={() => setVote("yes")}
          className={[VOTE_BASE, "rounded-s-ds-sm", vote === "yes" ? "bg-ds-success text-ds-on-primary" : "bg-ds-success/15 text-ds-success"].join(" ")}
        >
          <Icon name="tabler:thumb-up" /> Yes
        </button>
        <button
          type="button"
          aria-pressed={vote === "no"}
          onClick={() => setVote("no")}
          className={[VOTE_BASE, "rounded-e-ds-sm", vote === "no" ? "bg-ds-danger text-ds-on-primary" : "bg-ds-danger/15 text-ds-danger"].join(" ")}
        >
          No <Icon name="tabler:thumb-down" />
        </button>
      </div>
    </div>
  );
}
