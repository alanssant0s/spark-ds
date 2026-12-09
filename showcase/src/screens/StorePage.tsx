import { useMemo, useState, type ChangeEvent } from "react";
import {
  Button,
  Chip,
  Link,
  SearchInput,
  StoreCard,
  Text,
} from "@innova/design-system";
import {
  MarketingNav,
  marketingNavLinkActiveClass,
  marketingNavLinkClass,
} from "../components/MarketingNav";

type Category = "todos" | "suite" | "tokens" | "acessorios" | "servicos";

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "suite", label: "Suite" },
  { id: "tokens", label: "Tokens" },
  { id: "acessorios", label: "Acessórios" },
  { id: "servicos", label: "Serviços" },
];

const CAPACITIES = ["Starter", "Pro", "Enterprise", "Gov"] as const;

const PRODUCTS: {
  title: string;
  price: string;
  category: Exclude<Category, "todos">;
  blurb: string;
  swatch: string;
}[] = [
  {
    title: "Pulse Suite",
    price: "A partir de R$ 0",
    category: "suite",
    blurb: "Landing + operação num só chassis.",
    swatch: "bg-ds-primary",
  },
  {
    title: "Atlas",
    price: "R$ 1.290/mês",
    category: "suite",
    blurb: "Mapas, metas e cobertura.",
    swatch: "bg-ds-surface-tile-1",
  },
  {
    title: "Legis",
    price: "R$ 890/mês",
    category: "suite",
    blurb: "Gabinete, agenda e demandas.",
    swatch: "bg-ds-ink",
  },
  {
    title: "Flare",
    price: "R$ 690/mês",
    category: "suite",
    blurb: "Campo e sincronização offline.",
    swatch: "bg-ds-primary-on-dark",
  },
  {
    title: "Kit de tokens Tailwind",
    price: "Incluído",
    category: "tokens",
    blurb: "@theme com prefixo ds.",
    swatch: "bg-ds-primary-focus",
  },
  {
    title: "DESIGN.md Apple",
    price: "Fonte de verdade",
    category: "tokens",
    blurb: "Cores, tipo, spacing e componentes.",
    swatch: "bg-ds-canvas border border-ds-hairline",
  },
  {
    title: "Biblioteca tipográfica",
    price: "SF Pro / Inter",
    category: "tokens",
    blurb: "Display 600 + body 17px.",
    swatch: "bg-ds-canvas-parchment border border-ds-hairline",
  },
  {
    title: "Product Tile",
    price: "Full-bleed",
    category: "acessorios",
    blurb: "Alternância claro/escuro.",
    swatch: "bg-ds-surface-tile-2",
  },
  {
    title: "Store Card",
    price: "18px radius",
    category: "acessorios",
    blurb: "Hairline + padding 24px.",
    swatch: "bg-ds-surface-pearl border border-ds-hairline",
  },
  {
    title: "Search Pill",
    price: "44px",
    category: "acessorios",
    blurb: "Mesmo grammar do CTA.",
    swatch: "bg-white border border-ds-hairline",
  },
  {
    title: "Focus Ring Pack",
    price: "#0071e3",
    category: "acessorios",
    blurb: "Outline 2px system-wide.",
    swatch: "bg-ds-primary-focus",
  },
  {
    title: "Workshop DS",
    price: "Sob consulta",
    category: "servicos",
    blurb: "Alinhamento visual com o time.",
    swatch: "bg-ds-ink-muted-80",
  },
  {
    title: "Audit de UI",
    price: "Sob consulta",
    category: "servicos",
    blurb: "Checklist contra o DESIGN.md.",
    swatch: "bg-ds-ink-muted-48",
  },
  {
    title: "Implementação Next",
    price: "Pacote",
    category: "servicos",
    blurb: "Plug tokens + componentes.",
    swatch: "bg-ds-primary",
  },
];

type StorePageProps = {
  onOpenComponents?: () => void;
  onGoHome?: () => void;
};

export function StorePage({ onOpenComponents, onGoHome }: StorePageProps) {
  const [category, setCategory] = useState<Category>("todos");
  const [capacity, setCapacity] = useState<(typeof CAPACITIES)[number]>("Pro");
  const [query, setQuery] = useState("");
  const [bagCount, setBagCount] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const byCategory = category === "todos" || item.category === category;
      const byQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.blurb.toLowerCase().includes(q);
      return byCategory && byQuery;
    });
  }, [category, query]);

  return (
    <main className="min-h-[calc(100vh-88px)] bg-ds-canvas-parchment pb-28">
      <MarketingNav
        surface="parchment"
        onLogoClick={onGoHome}
        actions={
          <>
            <Button
              size="sm"
              variant="pearl"
              className="hidden sm:inline-flex"
              onClick={onOpenComponents}
            >
              Components
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => setBagCount((n) => n + 1)}
            >
              Bag {bagCount > 0 ? `(${bagCount})` : ""}
            </Button>
          </>
        }
      >
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            className={
              category === item.id
                ? marketingNavLinkActiveClass
                : marketingNavLinkClass
            }
          >
            {item.label}
          </button>
        ))}
      </MarketingNav>

      {/* Hero */}
      <section className="bg-ds-canvas px-6 py-ds-xxl md:px-20">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Text variant="caption-strong" tone="muted-80" className="mb-3 block">
              Loja do Design System
            </Text>
            <Text variant="display-lg" className="max-w-[16ch]">
              Tudo o que você precisa para construir no ritmo Apple.
            </Text>
            <Text variant="lead" className="mt-ds-sm max-w-[36ch]">
              Suite, tokens, acessórios e serviços — no mesmo grammar de cards, pills e Action Blue.
            </Text>
            <div className="mt-ds-md flex flex-wrap gap-ds-sm">
              <Button variant="store-hero" onClick={() => setCategory("suite")}>
                Explorar suite
              </Button>
              <Button size="lg" variant="secondary" onClick={onOpenComponents}>
                Ver componentes
              </Button>
            </div>
          </div>
          <div className="lp-float relative aspect-[4/3] overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-surface-pearl shadow-ds-product">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#ffffff,transparent_45%),radial-gradient(circle_at_80%_70%,#0066cc22,transparent_50%)]" />
            <div className="absolute inset-6 grid grid-cols-2 gap-3">
              {["Pulse", "Atlas", "Legis", "Flare"].map((name, i) => (
                <div
                  key={name}
                  className={`flex flex-col justify-end rounded-ds-md p-4 ${
                    i % 2 === 0 ? "bg-ds-canvas" : "bg-ds-surface-tile-1"
                  }`}
                >
                  <Text
                    variant="body-strong"
                    tone={i % 2 === 0 ? "ink" : "on-dark"}
                  >
                    {name}
                  </Text>
                  <Text
                    variant="caption"
                    tone={i % 2 === 0 ? "muted-80" : "muted"}
                  >
                    Em estoque
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Configurator strip */}
      <section className="border-y border-ds-hairline bg-ds-canvas px-6 py-ds-xl md:px-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-ds-md flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <Text variant="tagline">Configure o plano</Text>
              <Text variant="body" tone="muted-80" className="mt-1 max-w-xl">
                Chips pill no grammar do iPhone buy page — selecionado ganha ring Focus Blue.
              </Text>
            </div>
            <Text variant="body-strong">
              Selecionado: {capacity}
            </Text>
          </div>
          <div className="flex flex-wrap gap-ds-sm">
            {CAPACITIES.map((option) => (
              <Chip
                key={option}
                selected={capacity === option}
                onClick={() => setCapacity(option)}
              >
                {option}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="px-6 py-ds-xxl md:px-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-ds-xl flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Text variant="display-md">
                {category === "todos"
                  ? "Catálogo"
                  : CATEGORIES.find((c) => c.id === category)?.label}
              </Text>
              <Text variant="body" tone="muted-80" className="mt-1">
                {filtered.length} {filtered.length === 1 ? "item" : "itens"}
                {query ? ` para “${query}”` : ""}
              </Text>
            </div>
            <div className="w-full max-w-md">
              <SearchInput
                value={query}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                placeholder="Buscar na Store"
                aria-label="Buscar na Store"
              />
            </div>
          </div>

          <div className="mb-ds-lg flex gap-2 overflow-x-auto pb-1 md:hidden">
            {CATEGORIES.map((item) => (
              <Chip
                key={item.id}
                selected={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </Chip>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-ds-lg border border-ds-hairline bg-ds-canvas px-6 py-16 text-center">
              <Text variant="tagline">Nenhum item encontrado</Text>
              <Text variant="body" tone="muted-80" className="mt-2">
                Tente outro termo ou limpe os filtros.
              </Text>
              <Button
                className="mt-6"
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setCategory("todos");
                }}
              >
                Limpar filtros
              </Button>
            </div>
          ) : (
            <div className="grid gap-ds-lg sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <StoreCard
                  key={item.title}
                  title={item.title}
                  price={`${item.price} · ${capacity}`}
                  action={{
                    label: "Adicionar",
                    onClick: () => setBagCount((n) => n + 1),
                  }}
                  image={
                    <div className="flex aspect-square flex-col items-center justify-center gap-3 bg-ds-surface-pearl p-6">
                      <div
                        className={`size-28 rounded-ds-lg shadow-ds-product ${item.swatch}`}
                      />
                      <Text variant="caption" tone="muted-80" className="text-center">
                        {item.blurb}
                      </Text>
                    </div>
                  }
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Help / services */}
      <section className="bg-ds-canvas px-6 py-ds-section md:px-20">
        <div className="mx-auto max-w-[1100px]">
          <Text variant="display-lg" className="mb-ds-xl text-center">
            Precisa de ajuda para escolher?
          </Text>
          <div className="grid gap-ds-lg md:grid-cols-3">
            {[
              {
                title: "Especialista DS",
                body: "Alguém do time te orienta no encaixe dos tokens na app Next.",
                cta: "Agendar",
              },
              {
                title: "Comparar planos",
                body: "Starter, Pro, Enterprise e Gov — com o mesmo Action Blue.",
                cta: "Comparar",
              },
              {
                title: "Documentação",
                body: "DESIGN.md, AGENTS.md e catálogo de componentes.",
                cta: "Abrir docs",
              },
            ].map((card) => (
              <article
                key={card.title}
                className="rounded-ds-lg border border-ds-hairline bg-ds-canvas-parchment p-ds-lg"
              >
                <Text variant="body-strong" as="h3">
                  {card.title}
                </Text>
                <Text variant="body" tone="muted-80" className="mt-2">
                  {card.body}
                </Text>
                <Link href="#" className="mt-4 inline-block">
                  {card.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky bag bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/8 bg-ds-canvas-parchment/80 px-6 py-3 backdrop-blur-[20px] backdrop-saturate-[180%]">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4">
          <div>
            <Text variant="body-strong" as="p">
              Plano {capacity}
            </Text>
            <Text variant="caption" tone="muted-80" as="p">
              {bagCount === 0
                ? "Bag vazia — adicione um item"
                : `${bagCount} ${bagCount === 1 ? "item" : "itens"} na bag`}
            </Text>
          </div>
          <Button
            variant="primary"
            disabled={bagCount === 0}
            onClick={() => setBagCount(0)}
          >
            Finalizar
          </Button>
        </div>
      </div>
    </main>
  );
}
