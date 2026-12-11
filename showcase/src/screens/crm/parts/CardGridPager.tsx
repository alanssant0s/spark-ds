import { useState } from "react";
import { NumberedPager } from "./NumberedPager";

/** O Paces mostra, sob as grades de cartões, um paginador circular fixo de 5 páginas. */
const GRID_PAGER_PAGES = 5;

/** Paginador circular das grades de cartões (`« 1 2 3 4 5 »`); só alterna a página destacada. */
export function CardGridPager() {
  const [page, setPage] = useState(1);
  return (
    <NumberedPager
      variant="rounded"
      className="mb-4 justify-center"
      page={page}
      totalPages={GRID_PAGER_PAGES}
      onPageChange={setPage}
    />
  );
}
