import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type FeedbackTone = "success" | "danger";

const FEEDBACK_TONE_CLASS: Record<FeedbackTone, string> = {
  success: "text-ds-success",
  danger: "text-ds-danger",
};

/** Mensagem curta abaixo do campo ("Looks good!", "Please provide ..."). */
export function FieldFeedback({
  tone,
  children,
  className,
}: {
  tone: FeedbackTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      role={tone === "danger" ? "alert" : undefined}
      className={cn("mt-1 font-ds-text text-xs", FEEDBACK_TONE_CLASS[tone], className)}
    >
      {children}
    </p>
  );
}
