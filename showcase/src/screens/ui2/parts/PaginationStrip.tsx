import { useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type {
  PagerLabel,
  PaginationAlign,
  PaginationShape,
  PaginationSize,
  PaginationStripConfig,
} from "@/data/ui2/pagination";
import { toneHoverText, toneSoft10, toneSolid, type Tone } from "./tones";

const alignClass: Record<PaginationAlign, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

/** Células coladas (`-space-x-px`): o padding define o tamanho. */
const joinedSizeClass: Record<PaginationSize, string> = {
  sm: "px-2 py-1",
  md: "px-3 py-1.5",
  lg: "px-6 py-3 text-base",
};

/** Células soltas e quadradas (`size-8.75`...). */
const boxedSizeClass: Record<PaginationSize, string> = {
  sm: "size-7.25",
  md: "size-8.75",
  lg: "size-12.5 text-base",
};

const cellBase =
  "flex items-center justify-center font-ds-text text-ds-body transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus";
const outlinedCell = "border border-ds-hairline bg-ds-canvas text-ds-ink hover:bg-ds-canvas-parchment";
const navCell =
  "gap-x-1.5 disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-ds-ink-muted-48";

function PagerContent({ label }: { label: PagerLabel }) {
  return "icon" in label ? <Icon name={label.icon} /> : <span>{label.text}</span>;
}

type CellProps = {
  shape: PaginationShape;
  size: PaginationSize;
  hoverTone: Tone;
};

function cellClass({ shape, size, hoverTone }: CellProps, extra?: string): string {
  const geometry =
    shape === "joined"
      ? cn(joinedSizeClass[size], "first:rounded-s-ds-sm last:rounded-e-ds-sm")
      : cn(boxedSizeClass[size], shape === "rounded" ? "rounded-ds-full" : "rounded-ds-xs");
  return cn(cellBase, geometry, extra, toneHoverText[hoverTone]);
}

export type PaginationStripProps = Omit<PaginationStripConfig, "id"> & {
  /** Páginas exibidas (`[1, 2, 3]` ou até 5). */
  pages: readonly number[];
};

/**
 * Faixa de paginação do Spark (junta, em caixas ou arredondada).
 * O `Pagination` do DS só tem o "pager" compacto, por isso esta versão local.
 */
export function PaginationStrip({
  shape,
  size = "md",
  prev,
  next,
  pages,
  initialPage,
  activeTone = "primary",
  activeStyle = "solid",
  prevDisabled = false,
  align = "start",
}: PaginationStripProps) {
  const [current, setCurrent] = useState<number | null>(initialPage ?? null);
  const lastPage = pages[pages.length - 1] ?? 1;
  const base = current ?? 1;

  // "Soft" destaca o texto na cor de perigo também no hover.
  const hoverTone: Tone = activeStyle === "soft" ? activeTone : "primary";
  const cell: CellProps = { shape, size, hoverTone };

  const activeClass =
    activeStyle === "soft" ? toneSoft10[activeTone] : cn(toneSolid[activeTone], "border border-transparent");

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center", shape === "joined" ? "-space-x-px" : "gap-1.5", alignClass[align])}
    >
      <button
        type="button"
        aria-label="Previous"
        disabled={prevDisabled}
        onClick={() => setCurrent(Math.max(1, base - 1))}
        className={cellClass(cell, cn(outlinedCell, navCell))}
      >
        <PagerContent label={prev} />
      </button>
      {pages.map((page) => {
        const active = current === page;
        return (
          <button
            key={page}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => setCurrent(page)}
            className={cellClass(cell, active ? activeClass : outlinedCell)}
          >
            {page}
          </button>
        );
      })}
      <button
        type="button"
        aria-label="Next"
        disabled={base >= lastPage}
        onClick={() => setCurrent(Math.min(lastPage, base + 1))}
        className={cellClass(cell, cn(outlinedCell, navCell))}
      >
        <PagerContent label={next} />
      </button>
    </nav>
  );
}
