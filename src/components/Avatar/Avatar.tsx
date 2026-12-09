import { cn } from "../../lib/cn";

export type AvatarProps = {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClass = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-ds-caption",
  lg: "size-14 text-ds-body",
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn("rounded-ds-full object-cover", sizeClass[size], className)}
      />
    );
  }

  return (
    <span
      aria-label={name}
      className={cn(
        // Não usar ink/canvas: no chrome semi-dark ink vira branco e canvas some → inicial some.
        "inline-flex items-center justify-center rounded-ds-full bg-ds-surface-black font-ds-text font-semibold text-ds-on-dark",
        sizeClass[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
