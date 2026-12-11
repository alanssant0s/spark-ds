import { useMemo, useRef } from "react";
import { DropdownMenu } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import {
  NAVBAR_DROPDOWN_ITEMS,
  NAVBAR_LINKS,
  NAVBAR_SECTIONS,
} from "@/data/ui2/scrollspy";
import { SpyContent, SpyLink } from "./SpyParts";
import { useScrollSpy } from "./useScrollSpy";

/** Altura da barra fixa (px) a descontar ao decidir qual seção está no topo. */
const NAVBAR_OFFSET = 70;
const SECTION_IDS = NAVBAR_SECTIONS.map(({ id }) => id);
const DROPDOWN_IDS = new Set(NAVBAR_DROPDOWN_ITEMS.map(({ id }) => id));

/** "Example in Navbar": barra fixa dentro de um painel rolável. */
export function NavbarSpy() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { activeId, scrollTo } = useScrollSpy(containerRef, SECTION_IDS, NAVBAR_OFFSET);
  const dropdownActive = DROPDOWN_IDS.has(activeId);

  const dropdownItems = useMemo(
    () =>
      NAVBAR_DROPDOWN_ITEMS.map(({ id, label }) => ({
        id,
        label,
        dividerBefore: id === "three",
        onSelect: () => scrollTo(id),
      })),
    [scrollTo],
  );

  return (
    <div ref={containerRef} className="relative max-h-73 overflow-y-auto">
      <header className="sticky top-0 z-10 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-ds-xs bg-ds-canvas-parchment px-6 py-3">
        <span className="py-1.25 font-ds-text text-lg font-semibold text-ds-ink">Navbar</span>
        <nav aria-label="Scrollspy" className="flex flex-wrap items-center justify-end gap-1">
          {NAVBAR_LINKS.map((item) => (
            <SpyLink key={item.id} item={item} active={activeId === item.id} onSelect={scrollTo} weight="regular" className="px-4 py-2" />
          ))}
          <DropdownMenu
            variant="menu"
            items={dropdownItems}
            trigger={
              <button
                type="button"
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-ds-xs border-0 px-4 py-2 font-ds-text text-ds-body leading-6 font-normal transition-colors",
                  dropdownActive
                    ? "bg-ds-primary text-ds-on-primary"
                    : "bg-transparent text-ds-ink-muted-80 hover:text-ds-primary",
                )}
              >
                Dropdown
                <Icon name="tabler:chevron-down" className="size-3.5" />
              </button>
            }
          />
        </nav>
      </header>
      <SpyContent sections={NAVBAR_SECTIONS} />
    </div>
  );
}
