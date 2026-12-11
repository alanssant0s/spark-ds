import type { ReactNode } from "react";
import { cn } from "@ds";
import { Icon } from "@/components/Icon";

export type ArrowLinkProps = {
  href?: string;
  center?: boolean;
  children: ReactNode;
};

/** Link "Know more →" / "Contact Us →" dos cartões do About us. */
export function ArrowLink({ href = "#", center = false, children }: ArrowLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "flex items-center gap-1 rounded-ds-sm font-ds-text text-ds-caption text-ds-primary transition-colors hover:text-ds-primary-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        center ? "justify-center" : "justify-start",
      )}
    >
      {children}
      <Icon name="tabler:arrow-right" />
    </a>
  );
}
