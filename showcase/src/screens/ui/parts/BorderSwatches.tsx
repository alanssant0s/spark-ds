import { cn } from "@ds/lib/cn";
import type { BorderSide, BorderWidth } from "../../../data/ui/colors";
import type { Tone } from "../../../data/ui/tones";
import { toneBorder, toneBorderSoft } from "./tones";

const SQUARE_CLASS = "size-9 bg-ds-surface-pearl/50";

const additiveSideClass: Record<BorderSide, string> = {
  all: "border",
  top: "border-t",
  end: "border-e",
  bottom: "border-b",
  start: "border-s",
};

const subtractiveSideClass: Record<BorderSide | "none", string> = {
  none: "border-none",
  all: "border",
  top: "border border-t-0",
  end: "border border-e-0",
  bottom: "border border-b-0",
  start: "border border-s-0",
};

const widthClass: Record<BorderWidth, string> = {
  1: "border",
  2: "border-2",
  3: "border-3",
  4: "border-4",
  5: "border-5",
};

const NEUTRAL_BORDER = "border-ds-hairline";

/** Quadrado de exemplo com borda, usado nos cartões de bordas da página Colors. */
export function BorderSquare({ className }: { className: string }) {
  return <div className={cn(SQUARE_CLASS, className)} />;
}

export function AdditiveSquare({ side }: { side: BorderSide }) {
  return <BorderSquare className={cn(NEUTRAL_BORDER, additiveSideClass[side])} />;
}

export function SubtractiveSquare({ side }: { side: BorderSide | "none" }) {
  return <BorderSquare className={cn(NEUTRAL_BORDER, subtractiveSideClass[side])} />;
}

export function WidthSquare({ width }: { width: BorderWidth }) {
  return <BorderSquare className={cn(NEUTRAL_BORDER, widthClass[width])} />;
}

export function ToneBorderSquare({ tone, soft = false }: { tone: Tone; soft?: boolean }) {
  return <BorderSquare className={cn("border", soft ? toneBorderSoft[tone] : toneBorder[tone])} />;
}
