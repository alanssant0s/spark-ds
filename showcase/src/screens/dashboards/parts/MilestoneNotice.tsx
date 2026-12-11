import { cn } from "@ds/lib/cn";
import { IconCircle } from "./IconCircle";

export type MilestoneNoticeProps = {
  message: string;
  value: string;
  caption: string;
  /** `plain` (Ecommerce): títulos Google Sans 500; `strong` (Analytics): 15px/600. */
  emphasis?: "plain" | "strong";
  className?: string;
};

const TITLE_CLASS: Record<NonNullable<MilestoneNoticeProps["emphasis"]>, string> = {
  plain: "text-ds-card-title font-medium",
  strong: "text-ds-card-title font-semibold",
};
const VALUE_CLASS: Record<NonNullable<MilestoneNoticeProps["emphasis"]>, string> = {
  plain: "text-base font-medium",
  strong: "text-ds-card-title font-semibold",
};
const CAPTION_CLASS: Record<NonNullable<MilestoneNoticeProps["emphasis"]>, string> = {
  plain: "",
  strong: "font-semibold",
};

/** Caixa tracejada "Congratulations !..." com medalha e número em destaque. */
export function MilestoneNotice({ message, value, caption, emphasis = "plain", className }: MilestoneNoticeProps) {
  return (
    <div className={cn("flex items-center justify-between gap-2.5 rounded-ds-xs border border-dashed border-ds-hairline p-2.5", className)}>
      <div className="flex items-center gap-2.5">
        <IconCircle icon="tabler:medal" tone="warning" size="lg" />
        <div>
          <h5 className={cn("font-ds-secondary leading-normal text-ds-ink", TITLE_CLASS[emphasis])}>Congratulations !...</h5>
          <p className="font-ds-text text-ds-ink-muted-48">{message}</p>
        </div>
      </div>
      <div className="text-end">
        <h4 className={cn("mt-1.25 font-ds-secondary leading-normal text-ds-ink", VALUE_CLASS[emphasis])}>{value}</h4>
        <span className={cn("font-ds-text text-xs text-ds-ink-muted-48 uppercase", CAPTION_CLASS[emphasis])}>{caption}</span>
      </div>
    </div>
  );
}
