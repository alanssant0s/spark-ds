import { cn } from "@ds";
import { TONE_SOLID, type FinanceTone } from "./ToneBadge";

const AVATAR_TONES: readonly FinanceTone[] = ["primary", "success", "info", "warning", "danger", "secondary"];
const HASH_MULTIPLIER = 31;
const MAX_INITIALS = 2;

type AvatarSize = "xs" | "sm";

const SIZE_CLASS: Record<AvatarSize, string> = {
  xs: "size-6 text-ds-fine-print",
  sm: "size-8 text-ds-caption",
};

/** Tom estável por nome (sem aleatoriedade na renderização). */
function toneFor(name: string): FinanceTone {
  let hash = 0;
  for (const char of name) hash = (hash * HASH_MULTIPLIER + char.charCodeAt(0)) % AVATAR_TONES.length;
  return AVATAR_TONES[hash] ?? "primary";
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, MAX_INITIALS)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Avatar com iniciais (o Spark usa fotos; aqui não há hotlink). */
export function PersonAvatar({ name, size = "xs" }: { name: string; size?: AvatarSize }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-ds-text font-bold",
        SIZE_CLASS[size],
        TONE_SOLID[toneFor(name)],
      )}
    >
      {initialsOf(name)}
    </span>
  );
}

export type PersonCellProps = {
  name: string;
  /** `heading` = nome em Google Sans 500 sem quebra (`h5 text-sm font-medium`), com gap de 10px. */
  nameStyle?: "plain" | "heading";
};

/** Avatar + nome em linha (colunas "Added By", "Received By"...). */
export function PersonCell({ name, nameStyle = "plain" }: PersonCellProps) {
  const isHeading = nameStyle === "heading";
  return (
    <span className={isHeading ? "inline-flex items-center gap-2.5" : "inline-flex items-center gap-3"}>
      <PersonAvatar name={name} />
      {isHeading ? <span className="font-ds-secondary font-medium whitespace-nowrap">{name}</span> : name}
    </span>
  );
}
