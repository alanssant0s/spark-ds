import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";

export type PlainLinkProps = {
  children: ReactNode;
  className?: string;
};

/** Link de texto do Spark (`hover:text-primary`) sem destino: a navegação é só ilustrativa. */
export function PlainLink({ children, className }: PlainLinkProps) {
  return (
    <a
      href="#!"
      onClick={(event) => event.preventDefault()}
      className={cn(
        "rounded-ds-xs no-underline transition-colors hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        className,
      )}
    >
      {children}
    </a>
  );
}
