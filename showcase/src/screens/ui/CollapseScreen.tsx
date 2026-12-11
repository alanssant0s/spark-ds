import { useId, useState } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { COLLAPSE_EXAMPLE_TEXT, SHOW_HIDE_SUMMARY, SHOW_HIDE_DETAIL } from "../../data/ui/collapse";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";
import { ToneButton } from "./parts/ToneButton";

/** Cartão "Collapse": botão que mostra/oculta um bloco tracejado (começa aberto, como no Spark). */
function CollapseExample() {
  const panelId = useId();
  const [open, setOpen] = useState(true);
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <ToneButton tone="primary" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((current) => !current)}>
          Collapse Button
        </ToneButton>
      </div>
      {open ? (
        <div id={panelId} className="w-full overflow-hidden shadow-[var(--shadow-ds-product)]">
          <div className="rounded-ds-lg border border-dashed border-ds-surface-pearl bg-ds-canvas p-5">
            {COLLAPSE_EXAMPLE_TEXT}
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Cartão "Show/Hide Collapse": link "Read more / Read less" que revela o texto extra. */
function ShowHideExample() {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  return (
    <>
      <p>{SHOW_HIDE_SUMMARY}</p>
      {open ? (
        <div id={panelId} className="w-full overflow-hidden">
          <p className="mt-2">{SHOW_HIDE_DETAIL}</p>
        </div>
      ) : null}
      <p className="mt-2">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
          className="inline-flex cursor-pointer items-center gap-x-1 rounded-ds-sm text-sm font-semibold text-ds-primary decoration-2 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          {open ? "Read less" : "Read more"}
          <Icon name="tabler:chevron-up" className={cn("shrink-0 text-base transition-transform", open && "rotate-180")} />
        </button>
      </p>
    </>
  );
}

export default function CollapseScreen() {
  return (
    <CatalogGrid>
      <CatalogSection title="Collapse">
        <CollapseExample />
      </CatalogSection>
      <CatalogSection title="Show/Hide Collapse">
        <ShowHideExample />
      </CatalogSection>
    </CatalogGrid>
  );
}
