import { useRef } from "react";
import { cn } from "@ds/lib/cn";
import type { SpyNavItem, SpySection } from "@/data/ui2/scrollspy";
import { SpyContent, SpyLink } from "./SpyParts";
import { useScrollSpy } from "./useScrollSpy";

/** Pequena folga (px) entre o topo do painel e a seção considerada ativa. */
const SIDE_OFFSET = 8;

export type SideSpyProps = {
  nav: readonly SpyNavItem[];
  sections: readonly SpySection[];
  /** Altura máxima do painel (`max-h-75`). */
  maxHeight: string;
  /** `tree`: menu com sub-itens e divisória; `list`: lista com bordas (3º cartão). */
  variant: "tree" | "list";
};

/** Contêiner rolável com um menu lateral fixo e o texto à direita. */
export function SideSpy({ nav, sections, maxHeight, variant }: SideSpyProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ids = sections.map(({ id }) => id);
  const { activeId, scrollTo } = useScrollSpy(containerRef, ids, SIDE_OFFSET);

  const isActive = (item: SpyNavItem): boolean =>
    activeId === item.id || (item.children?.some(({ id }) => id === activeId) ?? false);

  return (
    <div ref={containerRef} className={cn("relative overflow-y-auto", maxHeight)}>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-4 lg:grid-cols-6">
        <div className={cn(variant === "tree" && "border-ds-hairline md:border-e md:pe-2 lg:pe-7.5")}>
          {variant === "tree" ? (
            <ul className="sticky top-0 m-0 list-none p-0">
              {nav.map((item) => (
                <li key={item.id}>
                  <SpyLink item={item} active={isActive(item)} onSelect={scrollTo} className="mb-1 px-4 py-2" />
                  {item.children ? (
                    <ul className="m-0 list-none p-0">
                      {item.children.map((child) => (
                        <li key={child.id} className="ms-6">
                          <SpyLink item={child} active={activeId === child.id} onSelect={scrollTo} weight="regular" className="mb-1 px-4 py-2 text-ds-ink" />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="sticky top-0 m-0 list-none rounded-ds-xs border border-ds-hairline p-0">
              {nav.map((item, index) => (
                <li key={item.id} className={cn(index < nav.length - 1 && "border-b border-ds-hairline")}>
                  <SpyLink item={item} active={activeId === item.id} onSelect={scrollTo} tone="soft" className="px-4.75 py-3" />
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="md:col-span-3 lg:col-span-5">
          <SpyContent sections={sections} />
        </div>
      </div>
    </div>
  );
}
