import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";

export type EmptyStateProps = {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-ds-lg border border-ds-hairline bg-ds-canvas px-6 py-16 text-center",
        className,
      )}
    >
      {icon ? <div className="mb-4 text-ds-ink-muted-48">{icon}</div> : null}
      <Text variant="tagline">{title}</Text>
      {description ? (
        <Text variant="body" tone="muted-80" className="mt-2 max-w-md">
          {description}
        </Text>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
