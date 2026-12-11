import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import type { DeltaDirection } from "@/data/dashboards/types";

export type { DeltaDirection };

export type DeltaTextProps = {
  direction: DeltaDirection;
  value: string;
  className?: string;
};

/** Variação com seta: verde para alta, vermelho para queda. */
export function DeltaText({ direction, value, className }: DeltaTextProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        direction === "up" ? "text-ds-success" : "text-ds-danger",
        className,
      )}
    >
      <Icon name={direction === "up" ? "tabler:arrow-up" : "tabler:arrow-down"} />
      {value}
    </span>
  );
}
