import type { LayoutPageConfig } from "@/data/layouts/layoutPages";
import { LayoutHint } from "./LayoutHint";
import { Preloader } from "./Preloader";
import { SampleCard } from "./SampleCard";

/** Altura do bloco que força rolagem em `layouts-scrollable` (`min-height: 100vh`). */
const SCROLL_FILLER_CLASS = "min-h-screen";

/** Corpo compartilhado por todas as páginas de layout; só muda a configuração. */
export function LayoutSampleBody({ page }: { page: LayoutPageConfig }) {
  return (
    <div className={page.width === "container" ? "container mx-auto px-3" : undefined}>
      {page.preloader ? <Preloader /> : null}
      {page.hint ? <LayoutHint hint={page.hint} /> : null}
      {page.scrollFiller ? <div className={SCROLL_FILLER_CLASS} aria-hidden /> : <SampleCard />}
    </div>
  );
}
