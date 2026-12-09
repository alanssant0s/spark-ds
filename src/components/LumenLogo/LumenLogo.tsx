import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { LumenMark, type LumenMarkProps } from "./LumenMark";

type LogoContentProps = {
  markVariant?: LumenMarkProps["variant"];
  showDs?: boolean;
  size?: number;
};

function LogoContent({
  markVariant = "brand",
  showDs = true,
  size = 28,
}: LogoContentProps) {
  return (
    <>
      <LumenMark
        variant={markVariant}
        width={size}
        height={size}
        className="shrink-0"
        aria-hidden
      />
      <span className="font-ds-text text-[15px] leading-none tracking-[-0.04em]">
        <span className="font-semibold">Lumen</span>
        {showDs ? (
          <span className="ml-1.5 font-normal opacity-45">DS</span>
        ) : null}
      </span>
    </>
  );
}

export type LumenLogoProps = LogoContentProps &
  (
    | (HTMLAttributes<HTMLSpanElement> & { onClick?: undefined })
    | (Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
        onClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
      })
  );

export function LumenLogo({
  markVariant = "brand",
  showDs = true,
  size = 28,
  className,
  onClick,
  ...props
}: LumenLogoProps) {
  const classes = cn(
    "inline-flex items-center gap-2.5",
    onClick &&
      "cursor-pointer rounded-ds-md text-inherit transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary-focus",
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
        <LogoContent
          markVariant={markVariant}
          showDs={showDs}
          size={size}
        />
      </button>
    );
  }

  return (
    <span
      className={classes}
      {...(props as HTMLAttributes<HTMLSpanElement>)}
    >
      <LogoContent markVariant={markVariant} showDs={showDs} size={size} />
    </span>
  );
}
