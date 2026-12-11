import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "@ds";
import { cn } from "@ds/lib/cn";
import { toneButton, type Tone } from "./tones";

export type ToneButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
  tone?: Tone;
  /** `sm` = `.btn-sm` (30px); `md` = `.btn` (37px). */
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
};

/** `Button` do DS (primário) pintado com qualquer cor contextual do Spark. */
export function ToneButton({ tone = "primary", size = "md", className, children, ...rest }: ToneButtonProps) {
  return (
    <Button variant="primary" size={size} className={cn("border border-transparent", toneButton[tone], className)} {...rest}>
      {children}
    </Button>
  );
}
