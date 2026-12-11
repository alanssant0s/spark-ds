import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import { toneSolid, type Tone } from "./tones";

/** Contador em pílula sólida (`badge bg-primary text-white rounded-full`). */
export function CountBadge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-1 rounded-ds-full px-[0.75em] py-[0.15em] font-ds-text text-[10.5px] leading-normal font-semibold",
        toneSolid[tone],
      )}
    >
      {children}
    </span>
  );
}
