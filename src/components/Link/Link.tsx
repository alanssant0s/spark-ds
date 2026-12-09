import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  onDark?: boolean;
  children: ReactNode;
};

export function Link({ onDark = false, className, children, ...props }: LinkProps) {
  return (
    <a
      className={cn(
        "font-ds-text text-ds-body font-normal leading-[1.47] tracking-[-0.374px] transition-opacity active:opacity-70",
        onDark ? "text-ds-primary-on-dark" : "text-ds-primary",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
