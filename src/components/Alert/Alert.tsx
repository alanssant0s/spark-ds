import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type AlertTone = "info" | "success" | "error" | "warning";

export type AlertProps = {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  className?: string;
};

const toneClass: Record<AlertTone, string> = {
  info: "border-ds-primary/30 bg-ds-primary/5 text-ds-ink",
  success: "border-[#28c840]/40 bg-[#28c840]/8 text-ds-ink",
  error: "border-ds-primary/40 bg-ds-primary/8 text-ds-ink",
  warning: "border-[#febc2e]/50 bg-[#febc2e]/10 text-ds-ink",
};

export function Alert({ tone = "info", title, children, className }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-ds-lg border px-4 py-3",
        toneClass[tone],
        className,
      )}
    >
      {title ? (
        <Text variant="body-strong" as="p" className="mb-1">
          {title}
        </Text>
      ) : null}
      <Text variant="body" as="div">
        {children}
      </Text>
    </div>
  );
}
