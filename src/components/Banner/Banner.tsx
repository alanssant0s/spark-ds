import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";
import type { AlertTone } from "../feedback/tones";

export type BannerProps = {
  tone?: AlertTone;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
};

const toneClass: Record<AlertTone, string> = {
  info: "bg-[#0A84FF] text-white",
  success: "bg-[#28C840] text-white",
  error: "bg-[#FF3B30] text-white",
  warning: "bg-[#FEBC2E] text-[#1d1d1f]",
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
