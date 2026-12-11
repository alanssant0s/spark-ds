import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@ds";
import { SOLID_BG, type Tone } from "./tones";

export type ActionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & {
  tone: Tone;
  children: ReactNode;
};

/** Link com aparência de botão sólido em um tom semântico (o `Button` do DS só tem o tom primário). */
export function ActionLink({ tone, children, ...props }: ActionLinkProps) {
  return (
    <a
      className={cn(
        "inline-flex h-10 items-center justify-center gap-1.5 rounded-ds-md px-4 font-ds-text text-ds-body font-medium text-ds-on-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        SOLID_BG[tone],
      )}
      {...props}
    >
      {children}
    </a>
  );
}
