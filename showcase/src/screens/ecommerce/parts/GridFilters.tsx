import type { ReactNode } from "react";
import { Card, Checkbox, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { GRID_BRAND_FACETS, GRID_CATEGORY_FACETS, GRID_PRICE_DEFAULTS, GRID_RATING_FACETS, type FacetOption } from "@/data/ecommerce/products";
import { PriceRangeSlider } from "./PriceRangeSlider";
import { RatingStars } from "./RatingStars";

/** O `Checkbox` do DS usa 12px entre caixa e rótulo; o Spark usa 6px. */
const CHECKBOX_TIGHT_CLASS = "[&_label]:gap-1.5";

function CountBadge({ count }: { count?: number }) {
  if (count === undefined) return null;
  return <span className="rounded-ds-sm bg-ds-canvas-parchment px-[5.25px] py-[1.575px] font-ds-text text-[10.5px] leading-normal font-semibold text-ds-ink">{count}</span>;
}

function FacetSection({ title, action, children, last = false }: { title: string; action?: string; children: ReactNode; last?: boolean }) {
  return (
    <section className={`p-5 ${last ? "" : "border-b border-dashed border-ds-hairline"}`}>
      <div className="mb-4.5 flex items-center justify-between">
        <h5 className="font-ds-secondary text-sm font-medium text-ds-ink">{title}</h5>
        {action ? <span className="font-semibold text-ds-primary">{action}</span> : null}
      </div>
      {children}
    </section>
  );
}

function FacetList({ prefix, options }: { prefix: string; options: FacetOption[] }) {
  return (
    <div className="mt-1.5 flex flex-col gap-2.5">
      {options.map((option) => (
        <div key={option.label} className="flex items-center justify-between gap-2">
          <Checkbox id={`${prefix}-${option.label}`} className={CHECKBOX_TIGHT_CLASS} label={<span className="font-normal text-ds-ink-muted-48">{option.label}</span>} />
          <CountBadge count={option.count} />
        </div>
      ))}
    </div>
  );
}

/** Coluna de filtros do grid: busca, categorias, marcas, preço e avaliações. */
export function GridFilters() {
  return (
    <Card flush className="h-fit">
      <div className="border-b border-dashed border-ds-hairline p-5">
        <TextField size="sm" aria-label="Search product name" placeholder="Search product name..." leading={<Icon name="tabler:search" className="size-4" />} />
      </div>
      <FacetSection title="Category:" action="View All">
        <FacetList prefix="category" options={GRID_CATEGORY_FACETS} />
      </FacetSection>
      <FacetSection title="Brands:" action="View All">
        <FacetList prefix="brand" options={GRID_BRAND_FACETS} />
      </FacetSection>
      <FacetSection title="Price:">
        <PriceRangeSlider floor={GRID_PRICE_DEFAULTS.floor} ceiling={GRID_PRICE_DEFAULTS.ceiling} initialMin={GRID_PRICE_DEFAULTS.min} initialMax={GRID_PRICE_DEFAULTS.max} />
      </FacetSection>
      <FacetSection title="Ratings:" last>
        <div className="mt-1.5 flex flex-col gap-2.5">
          {GRID_RATING_FACETS.map((facet) => (
            <div key={facet.stars} className="flex items-center justify-between gap-2">
              <Checkbox
                id={`rating-${facet.stars}`}
                className={CHECKBOX_TIGHT_CLASS}
                label={
                  <span className="flex items-center">
                    <RatingStars value={facet.stars} iconClassName="size-3.5" />
                    <span className="ms-1.25 font-normal text-ds-ink-muted-48">{facet.stars} Stars & Up</span>
                  </span>
                }
              />
              <CountBadge count={facet.count} />
            </div>
          ))}
        </div>
      </FacetSection>
    </Card>
  );
}
