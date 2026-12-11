import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import type { LayoutPageConfig } from "@/data/layouts/layoutPages";

type Hint = NonNullable<LayoutPageConfig["hint"]>;

const toneClass: Record<Hint["tone"], string> = {
  info: "border-ds-info bg-ds-info/10 text-ds-info",
  warning: "border-ds-warning bg-ds-warning/10 text-ds-warning",
};

/** Dica com filete lateral ("To enable X, add ... to the <html> tag"), igual ao alerta do Paces. */
export function LayoutHint({ hint }: { hint: Hint }) {
  return (
    <div
      role="note"
      className={cn(
        "mb-4 flex items-start gap-3 rounded-md border-s-3 px-4 py-3 font-ds-text text-ds-body",
        toneClass[hint.tone],
      )}
    >
      <div className="h-6.5 shrink-0">
        <Icon name="tabler:info-circle" className="size-5" />
      </div>
      <p>
        {hint.segments.map((segment, index) =>
          segment.kind === "code" ? (
            <code key={index} className="font-mono text-ds-caption text-rose-400">
              {segment.value}
            </code>
          ) : (
            <span key={index}>{segment.value}</span>
          ),
        )}
      </p>
    </div>
  );
}
