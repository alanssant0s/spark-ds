import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { LumenMark } from "./LumenMark";

type LockupContentProps = {
  size?: number;
  markVariant?: "brand" | "mono";
};

function LockupContent({
  size = 28,
  markVariant = "brand",
}: LockupContentProps) {
  return (
    <>
      <LumenMark
        variant={markVariant}
        width={size}
        height={size}
        className="shrink-0"
        aria-hidden
      />
      <span className="font-ds-text text-[17px] leading-none tracking-[-0.03em]">
        <span className="font-bold text-ds-ink">Spark</span>
        <span className="ml-1.5 font-semibold text-ds-ink-muted-80">DS</span>
      </span>
    </>
  );
}

export type BrandLockupProps = LockupContentProps &
  (
    | (HTMLAttributes<HTMLDivElement> & { onClick?: undefined })
    | (Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
        onClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
      })
  );

/** Mark + “Spark DS” em uma linha. Com `onClick`, vira botão de home. */
export function BrandLockup({
  size = 28,
  markVariant = "brand",
  className,
  onClick,
  ...props
}: BrandLockupProps) {
  const classes = cn(
    "inline-flex min-w-0 items-center gap-2.5",
    onClick &&
      "cursor-pointer rounded-ds-md p-0 text-inherit transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary-focus",
    className,
  );

  if (onClick) {
    return (
      <button
        type="button"
        aria-label="Ir para o início"
        className={classes}
        onClick={onClick}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        <LockupContent size={size} markVariant={markVariant} />
      </button>
    );
  }

  return (
    <div
      className={classes}
      {...(props as HTMLAttributes<HTMLDivElement>)}
    >
      <LockupContent size={size} markVariant={markVariant} />
    </div>
  );
}
