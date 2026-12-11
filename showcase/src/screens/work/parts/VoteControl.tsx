import { Icon } from "@/components/Icon";
import type { UserVote } from "@/data/work/votes";
import { cn } from "@ds/lib/cn";

export type VoteControlProps = {
  score: number;
  userVote: UserVote;
  disabled: boolean;
  subject: string;
  onVote: (direction: Exclude<UserVote, null>) => void;
};

type ArrowProps = {
  direction: Exclude<UserVote, null>;
  active: boolean;
  disabled: boolean;
  label: string;
  onClick: () => void;
};

function Arrow({ direction, active, disabled, label, onClick }: ArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:cursor-not-allowed disabled:opacity-40",
        active ? "text-ds-danger" : "text-ds-primary",
      )}
    >
      <Icon name={direction === "up" ? "tabler:chevron-up" : "tabler:chevron-down"} className="size-5" />
    </button>
  );
}

/** Coluna de votos: seta para cima, pontuação e seta para baixo. */
export function VoteControl({ score, userVote, disabled, subject, onVote }: VoteControlProps) {
  return (
    <div className="flex flex-col items-stretch gap-1.5 text-center">
      <Arrow direction="up" active={userVote === "up"} disabled={disabled} label={`Upvote ${subject}`} onClick={() => onVote("up")} />
      <h5 className="text-base font-bold text-ds-ink" aria-live="polite">
        {score}
      </h5>
      <Arrow direction="down" active={userVote === "down"} disabled={disabled} label={`Downvote ${subject}`} onClick={() => onVote("down")} />
    </div>
  );
}
