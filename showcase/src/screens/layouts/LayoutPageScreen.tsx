import { LAYOUT_PAGES } from "@/data/layouts/layoutPages";
import { useHashRoute } from "@/routes/useHashRoute";
import { LayoutSampleBody } from "./parts/LayoutSampleBody";

/**
 * Tela única das 17 páginas de layout: no Spark todas têm o mesmo corpo
 * e só a configuração do shell (definida em `routes.ts`) muda.
 */
export default function LayoutPageScreen() {
  const { slug } = useHashRoute();
  const page = LAYOUT_PAGES.find((candidate) => candidate.slug === slug);
  return page ? <LayoutSampleBody page={page} /> : null;
}
