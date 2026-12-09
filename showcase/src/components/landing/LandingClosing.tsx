import { Button, Link, ProductTile, Text } from "@innova/design-system";

type LandingClosingProps = {
  onOpenComponents?: () => void;
  onOpenStore?: () => void;
  showSticky: boolean;
};

type FooterCol = {
  title: string;
  links: {
    label: string;
    action?: "store" | "components" | "hash";
    href?: string;
  }[];
};

const FOOTER_COLS: FooterCol[] = [
  {
    title: "Explorar",
    links: [
      { label: "Visão geral", action: "hash", href: "#overview" },
      { label: "Features", action: "hash", href: "#features" },
      { label: "Temas", action: "hash", href: "#temas" },
      { label: "Components", action: "components" },
    ],
  },
  {
    title: "Design System",
    links: [
      { label: "Catálogo", action: "components" },
      { label: "Store", action: "store" },
      { label: "Tokens", action: "components" },
      { label: "Pilares", action: "hash", href: "#pilares" },
    ],
  },
  {
    title: "Produto",
    links: [
      { label: "AppShell", action: "components" },
      { label: "Auth", action: "components" },
      { label: "Table densa", action: "components" },
    ],
  },
  {
    title: "Lumen",
    links: [
      { label: "Marca", action: "hash", href: "#overview" },
      { label: "Showcase", action: "hash", href: "#overview" },
      { label: "Innova", action: "hash", href: "#overview" },
    ],
  },
];

export function LandingClosing({
  onOpenComponents,
  onOpenStore,
  showSticky,
}: LandingClosingProps) {
  return (
    <>
      <section
        className="lp-reveal relative overflow-hidden bg-ds-surface-tile-1 px-6 py-ds-section text-center md:px-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(10,132,255,0.22) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(100,210,255,0.12) 0%, transparent 50%)",
          }}
        />
        <div className="relative mx-auto flex max-w-[820px] flex-col items-center gap-ds-md">
          <Text variant="caption-strong" tone="muted" as="p">
            Lumen DS
          </Text>
          <Text variant="display-lg" tone="on-dark" className="max-w-[22ch]">
            Menos chrome. Mais produto entregue.
          </Text>
          <Text variant="lead-airy" tone="muted" className="max-w-[40ch]">
            Cada token e cada componente existem para sumir — e deixar a
            operação, o marketing e o time brilharem.
          </Text>
          <Button size="lg" variant="primary" onClick={onOpenComponents}>
            Começar com Lumen
          </Button>
        </div>
      </section>

      <ProductTile
        className="lp-reveal"
        surface="light"
        titleVariant="hero-display"
        title="Pronto para o próximo release?"
        tagline="Pluga Lumen DS no app — themes, accents, shell e catálogo React tipado."
        primaryAction={{ label: "Abrir components", onClick: onOpenComponents }}
        secondaryAction={{ label: "Ver store", onClick: onOpenStore }}
      />

      <footer className="bg-ds-canvas-parchment px-6 py-16 md:px-20">
        <div className="mx-auto max-w-[980px]">
          <Text variant="fine-print" tone="muted-80" className="mb-8 block">
            Lumen DS — design system da Innova. Tokens, temas e componentes para
            produtos que precisam escalar com clareza.
          </Text>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <Text
                  variant="caption-strong"
                  tone="muted-80"
                  className="mb-2 block"
                >
                  {col.title}
                </Text>
                <Text variant="dense-link" tone="muted-80" as="div">
                  {col.links.map((link) => (
                    <span key={link.label} className="block">
                      {link.action === "store" ? (
                        <button
                          type="button"
                          className="cursor-pointer text-inherit underline-offset-2 hover:underline"
                          onClick={onOpenStore}
                        >
                          {link.label}
                        </button>
                      ) : link.action === "components" ? (
                        <button
                          type="button"
                          className="cursor-pointer text-inherit underline-offset-2 hover:underline"
                          onClick={onOpenComponents}
                        >
                          {link.label}
                        </button>
                      ) : (
                        <Link href={link.href ?? "#"}>{link.label}</Link>
                      )}
                    </span>
                  ))}
                </Text>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-3 border-t border-ds-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Text variant="fine-print" tone="muted-48">
              Copyright © {new Date().getFullYear()} Innova · Lumen Design
              System
            </Text>
            <Text variant="micro-legal" tone="muted-48">
              Brasil · PT-BR
            </Text>
          </div>
        </div>
      </footer>

      <div
        className={`fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ease-out ${
          showSticky ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="border-t border-black/8 bg-ds-canvas-parchment/80 px-6 py-3 backdrop-blur-[20px] backdrop-saturate-[180%]">
          <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4">
            <div>
              <Text variant="body-strong" as="p">
                Lumen DS
              </Text>
              <Text variant="caption" tone="muted-80" as="p">
                Temas, tokens e components — prontos para plugar
              </Text>
            </div>
            <Button size="lg" variant="primary" onClick={onOpenComponents}>
              Explorar
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
