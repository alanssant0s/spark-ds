import { Suspense, lazy, useMemo, type ComponentType } from "react";
import type { BreadcrumbPlacement } from "@/appearance/options";
import { PAGE_META } from "@/routes/pageMeta";
import { getPageInfo, getRoute } from "@/routes/registry";
import { PageFrame } from "./PageFrame";
import { UnbuiltScreen } from "./UnbuiltScreen";

function ScreenFallback() {
  return (
    <div
      className="h-40 animate-pulse rounded-ds-lg bg-ds-surface-pearl"
      aria-busy
    />
  );
}

/** Carrega a tela da rota (lazy) ou o marcador de "não construída". */
function useScreen(slug: string): ComponentType {
  return useMemo(() => {
    const route = getRoute(slug);
    return route ? lazy(route.load) : () => <UnbuiltScreen slug={slug} />;
  }, [slug]);
}

/** Conteúdo de uma rota dentro do shell, com a moldura de página. */
export function ShellRouteView({
  slug,
  breadcrumbPlacement,
}: {
  slug: string;
  breadcrumbPlacement?: BreadcrumbPlacement;
}) {
  const Screen = useScreen(slug);
  const info = getPageInfo(slug);
  const route = getRoute(slug);
  const meta = PAGE_META[slug];
  const title = route?.title ?? meta?.title ?? info?.title ?? slug;
  const breadcrumb = route?.breadcrumb ??
    meta?.breadcrumb ??
    info?.trail ?? [title];

  return (
    <PageFrame
      title={title}
      breadcrumb={breadcrumb}
      breadcrumbPlacement={breadcrumbPlacement}
    >
      <Suspense fallback={<ScreenFallback />}>
        <Screen />
      </Suspense>
    </PageFrame>
  );
}

/** Rota de tela cheia sem nenhum atalho (landing page): a própria tela cuida da navegação. */
export function StandaloneRouteView({ slug }: { slug: string }) {
  const Screen = useScreen(slug);
  return (
    <Suspense fallback={<ScreenFallback />}>
      <Screen />
    </Suspense>
  );
}

/** Rota sem chrome (auth, erros): só a tela e um atalho para voltar ao menu. */
export function BareRouteView({ slug }: { slug: string }) {
  const Screen = useScreen(slug);
  return (
    <div className="relative min-h-screen bg-ds-canvas-parchment">
      <Suspense fallback={<ScreenFallback />}>
        <Screen />
      </Suspense>
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-4 rounded-ds-pill border border-ds-hairline bg-ds-canvas px-4 py-2 shadow-sm">
        <a
          href="#index"
          className="font-ds-text text-ds-caption text-ds-ink-muted-48 transition-colors hover:text-ds-primary"
        >
          Voltar ao menu
        </a>
      </div>
    </div>
  );
}
