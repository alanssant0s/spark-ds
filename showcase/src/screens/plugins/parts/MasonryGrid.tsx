import { Children, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Colunas por largura de viewport (`md:w-1/2`, `xl:w-1/4` do Spark). */
const COLUMN_BREAKPOINTS: readonly { minWidth: number; columns: number }[] = [
  { minWidth: 1280, columns: 4 },
  { minWidth: 768, columns: 2 },
];
const SINGLE_COLUMN = 1;
const PERCENT = 100;

type ItemPosition = { top: number; column: number };

function columnsForViewport(): number {
  const match = COLUMN_BREAKPOINTS.find(({ minWidth }) => window.matchMedia(`(min-width: ${minWidth}px)`).matches);
  return match?.columns ?? SINGLE_COLUMN;
}

/** Coloca cada item na coluna mais curta, na ordem do DOM (algoritmo do Masonry.js). */
function packItems(heights: readonly number[], columns: number): { positions: ItemPosition[]; height: number } {
  const columnHeights = new Array<number>(columns).fill(0);
  const positions = heights.map((height): ItemPosition => {
    const column = columnHeights.indexOf(Math.min(...columnHeights));
    const top = columnHeights[column];
    columnHeights[column] += height;
    return { top, column };
  });
  return { positions, height: Math.max(...columnHeights) };
}

export type MasonryGridProps = {
  children: ReactNode;
  /** Espaçamento lateral entre colunas, em px (o contêiner compensa com margem negativa). */
  gutter: number;
  /** Espaçamento inferior de cada item, em px (entra na altura medida). */
  rowGap: number;
};

/** Grade "masonry": posiciona itens de alturas diferentes na coluna mais curta. */
export function MasonryGrid({ children, gutter, rowGap }: MasonryGridProps) {
  const items = Children.toArray(children);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [columns, setColumns] = useState(columnsForViewport);
  const [layout, setLayout] = useState<{ positions: ItemPosition[]; height: number } | null>(null);

  const relayout = useCallback(() => {
    const heights = itemRefs.current.slice(0, items.length).map((node) => node?.offsetHeight ?? 0);
    setLayout(packItems(heights, columns));
  }, [items.length, columns]);

  useEffect(() => {
    const queries = COLUMN_BREAKPOINTS.map(({ minWidth }) => window.matchMedia(`(min-width: ${minWidth}px)`));
    const update = () => setColumns(columnsForViewport());
    queries.forEach((query) => query.addEventListener("change", update));
    return () => queries.forEach((query) => query.removeEventListener("change", update));
  }, []);

  // Mede depois de aplicar a largura das colunas e remede quando um item muda de altura.
  useLayoutEffect(() => {
    relayout();
    const observer = new ResizeObserver(relayout);
    if (containerRef.current) observer.observe(containerRef.current);
    itemRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [relayout]);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ marginInline: -gutter, height: layout?.height }}
    >
      {items.map((item, index) => {
        const position = layout?.positions[index];
        return (
          <div
            key={index}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className="absolute"
            style={{
              width: `${PERCENT / columns}%`,
              left: position ? `${(position.column * PERCENT) / columns}%` : 0,
              top: position?.top ?? 0,
              visibility: position ? "visible" : "hidden",
              paddingInline: gutter,
              paddingBottom: rowGap,
            }}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}
