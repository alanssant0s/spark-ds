import { cn } from "@ds";

export type PersonAvatarSize = "xs" | "sm" | "lg";

const SIZE_CLASS: Record<PersonAvatarSize, string> = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-ds-fine-print",
  lg: "size-18 text-lg",
};

/** Paleta rotativa de tons suaves; o tom de cada pessoa é estável (hash do nome). */
const TONE_CLASSES: string[] = [
  "bg-ds-info-soft text-ds-primary",
  "bg-ds-success-soft text-ds-success",
  "bg-ds-warning-soft text-ds-warning",
  "bg-ds-danger-soft text-ds-danger",
];

function toneFor(name: string): string {
  let hash = 0;
  for (const char of name) hash += char.charCodeAt(0);
  return TONE_CLASSES[hash % TONE_CLASSES.length];
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Avatar com iniciais (o tema usa fotos; aqui evitamos hotlink). */
export function PersonAvatar({ name, size = "sm", className }: { name: string; size?: PersonAvatarSize; className?: string }) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-ds-text font-semibold",
        SIZE_CLASS[size],
        toneFor(name),
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}
