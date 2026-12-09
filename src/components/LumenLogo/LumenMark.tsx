import type { SVGProps } from "react";

export type LumenMarkProps = SVGProps<SVGSVGElement> & {
  /** `brand` = dark tile + blue sector; `mono` = currentColor */
  variant?: "brand" | "mono";
};

export function LumenMark({
  variant = "brand",
  className,
  ...props
}: LumenMarkProps) {
  if (variant === "mono") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="Lumen"
        className={className}
        {...props}
      >
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke="currentColor"
          strokeWidth="2.5"
          opacity="0.28"
        />
        <circle
          cx="32"
          cy="32"
          r="13.5"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.55"
        />
        <path
          d="M32 12A20 20 0 0 1 49.32 41.18L32 32Z"
          fill="currentColor"
        />
        <circle cx="32" cy="32" r="6.5" fill="currentColor" opacity="0.92" />
        <circle cx="44.5" cy="19.5" r="2.25" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Lumen"
      className={className}
      {...props}
    >
      <rect width="64" height="64" rx="16" fill="#0B0B0C" />
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="#F5F5F7"
        strokeWidth="2.5"
        opacity="0.22"
      />
      <circle
        cx="32"
        cy="32"
        r="13.5"
        stroke="#F5F5F7"
        strokeWidth="2"
        opacity="0.4"
      />
      <path d="M32 12A20 20 0 0 1 49.32 41.18L32 32Z" fill="#0A84FF" />
      <circle cx="32" cy="32" r="6.5" fill="#F5F5F7" />
      <circle cx="44.5" cy="19.5" r="2.25" fill="#64D2FF" />
    </svg>
  );
}
