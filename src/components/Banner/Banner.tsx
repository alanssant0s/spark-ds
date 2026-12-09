import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";
import type { AlertTone } from "../Alert";

export type BannerProps = {
  tone?: AlertTone;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
};

const toneClass: Record<AlertTone, string> = {
  info: "bg-ds-primary text-ds-on-primary",
  success: "bg-[#28c840] text-white",
  error: "bg-ds-ink text-ds-on-dark",
  warning: "bg-[#febc2e] text-ds-ink",
};

export function Banner({ tone = "info", children, action, className }: BannerProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4 px-4 py-3", toneClass[tone], className)}>
      <Text variant="caption" as="div" className="text-inherit">
        {children}
      </Text>
      {action}
    </div>
  );
}
