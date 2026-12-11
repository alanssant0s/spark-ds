import type { MouseEvent } from "react";
import { cn } from "@ds/lib/cn";
import type { SpyNavItem, SpySection } from "@/data/ui2/scrollspy";
import { spySectionProps } from "./useScrollSpy";

const BODY = "font-ds-text text-ds-body text-ds-ink";

/** Seções de texto marcadas para o scrollspy. */
export function SpyContent({ sections }: { sections: readonly SpySection[] }) {
  return (
    <div className="flex flex-col gap-4">
      {sections.map(({ id, title, level, paragraphs }) => {
        const Heading = level === 4 ? "h4" : "h5";
        return (
          <div key={id} {...spySectionProps(id)} className="flex flex-col gap-4">
            <Heading
              className={cn(
                "m-0 -mb-2 font-ds-text font-bold text-ds-ink-muted-80",
                level === 4 ? "text-lg" : "text-ds-body",
              )}
            >
              {title}
            </Heading>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className={cn("m-0", BODY)}>
                {paragraph}
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

type SpyLinkProps = {
  item: SpyNavItem;
  active: boolean;
  onSelect: (id: string) => void;
  className?: string;
  /** Aparência: pílula azul (menus) ou fundo cinza (lista). */
  tone?: "pill" | "soft";
  /** `navbar`/`child` = peso 400, linha 24px; `root`/`list` = peso 500 (`font-medium`). */
  weight?: "regular" | "medium";
};

const weightClass: Record<NonNullable<SpyLinkProps["weight"]>, string> = {
  regular: "text-ds-body leading-6 font-normal",
  medium: "text-ds-body font-medium",
};

/** Link de menu do scrollspy; `preventDefault` evita trocar o hash da rota do showcase. */
export function SpyLink({ item, active, onSelect, className, tone = "pill", weight = "medium" }: SpyLinkProps) {
  const handle = (event: MouseEvent) => {
    event.preventDefault();
    onSelect(item.id);
  };
  const activeClass = tone === "pill" ? "bg-ds-primary text-ds-on-primary" : "bg-ds-canvas-parchment text-ds-ink";
  return (
    <a
      href={`#${item.id}`}
      onClick={handle}
      aria-current={active ? "location" : undefined}
      className={cn(
        "block rounded-ds-xs font-ds-text transition-colors",
        weightClass[weight],
        active ? activeClass : (tone === "pill" && weight === "regular" ? "text-ds-ink-muted-80" : "text-ds-ink") + " hover:text-ds-primary",
        className,
      )}
    >
      {item.label}
    </a>
  );
}
