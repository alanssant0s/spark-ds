import { useCallback, useEffect, useState, type RefObject } from "react";

const SECTION_ATTR = "data-spy-id";

/** Distância extra (px) para a seção ficar sob o topo do contêiner ao clicar no menu. */
const SCROLL_TO_GAP = 1;

function findSection(container: HTMLElement, id: string): HTMLElement | null {
  return container.querySelector<HTMLElement>(`[${SECTION_ATTR}="${id}"]`);
}

export const spySectionProps = (id: string) => ({ [SECTION_ATTR]: id });

/**
 * Scrollspy dentro de um contêiner rolável: devolve a seção ativa (a última cujo topo já passou
 * do `offset`) e `scrollTo` para rolar até uma seção (sem mudar o hash da rota).
 */
export function useScrollSpy(containerRef: RefObject<HTMLElement | null>, ids: readonly string[], offset: number) {
  const [activeId, setActiveId] = useState<string>(ids[0] ?? "");

  const update = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerTop = container.getBoundingClientRect().top;
    const atBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 1;

    let current = ids[0] ?? "";
    for (const id of ids) {
      const section = findSection(container, id);
      if (section && section.getBoundingClientRect().top - containerTop <= offset) current = id;
    }
    setActiveId(atBottom && container.scrollTop > 0 ? (ids[ids.length - 1] ?? current) : current);
  }, [containerRef, ids, offset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("scroll", update, { passive: true });
    update();
    return () => container.removeEventListener("scroll", update);
  }, [containerRef, update]);

  const scrollTo = useCallback(
    (id: string) => {
      const container = containerRef.current;
      const section = container ? findSection(container, id) : null;
      if (!container || !section) return;
      const delta = section.getBoundingClientRect().top - container.getBoundingClientRect().top - offset;
      container.scrollTo({ top: container.scrollTop + delta + SCROLL_TO_GAP, behavior: "smooth" });
    },
    [containerRef, offset],
  );

  return { activeId, scrollTo };
}
