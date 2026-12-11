import { cn } from "@ds/lib/cn";
import type { LinkSpec, LinkTone } from "../../../data/ui/links";
import { toneText } from "./tones";

const linkToneClass: Record<LinkTone, string> = {
  ...toneText,
  emphasis: "text-ds-ink",
};

const linkHoverClass: Record<LinkTone, string> = {
  primary: "hover:brightness-90",
  secondary: "hover:brightness-90",
  success: "hover:brightness-90",
  danger: "hover:brightness-90",
  warning: "hover:brightness-90",
  info: "hover:brightness-90",
  light: "hover:brightness-95",
  dark: "hover:brightness-125",
  emphasis: "hover:text-ds-ink-muted-80",
};

/** Link colorido do Spark (`text-*` com hover) e utilitários de opacidade/sublinhado. */
export function ToneLink({ label, tone, className }: LinkSpec) {
  return (
    <a
      href="#ui-links"
      onClick={(event) => event.preventDefault()}
      className={cn(
        "rounded-ds-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
        linkToneClass[tone],
        linkHoverClass[tone],
        className,
      )}
    >
      {label}
    </a>
  );
}
