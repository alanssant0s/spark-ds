import { ProductTile } from "@innova/design-system";
import {
  AccentMedia,
  DensityMedia,
  ShellMedia,
  ThemesMedia,
} from "./LandingFeatureMedia";

type LandingFeaturesProps = {
  onOpenComponents?: () => void;
  onOpenStore?: () => void;
};

export function LandingFeatures({
  onOpenComponents,
  onOpenStore,
}: LandingFeaturesProps) {
  return (
    <>
      <ProductTile
        id="temas"
        className="lp-reveal"
        surface="dark"
        title="Temas de verdade."
        tagline="Não é preset cosmético. Cursor, Linear, Notion e Apple — tipografia, raio e superfície trocam juntos."
        primaryAction={{ label: "Ver no showcase", onClick: onOpenComponents }}
        secondaryAction={{ label: "Abrir store", onClick: onOpenStore }}
        media={<ThemesMedia />}
      />

      <ProductTile
        id="features"
        className="lp-reveal"
        surface="light"
        title="Densidade que trabalha."
        tagline="Table sticky, chips compactos, modais e dropdowns portaled — feito para telas operacionais como Legis."
        primaryAction={{ label: "Ver components", onClick: onOpenComponents }}
        secondaryAction={{ label: "Explorar app", onClick: onOpenComponents }}
        media={<DensityMedia />}
      />

      <section className="grid md:grid-cols-2">
        <ProductTile
          className="lp-reveal"
          surface="parchment"
          compact
          title="Shell & Auth"
          tagline="AppShell, BrandLockup e AuthLayout — a marca Lumen já nasce no produto."
          primaryAction={{ label: "Ver auth", onClick: onOpenComponents }}
          media={<ShellMedia />}
        />
        <ProductTile
          className="lp-reveal"
          surface="dark-2"
          compact
          title="Accent vivo"
          tagline="Azul, azure e além. O accent aplica no documento — não fica preso no CSS do brand."
          primaryAction={{ label: "Trocar tema", onClick: onOpenComponents }}
          media={<AccentMedia />}
        />
      </section>

      <ProductTile
        id="tokens"
        className="lp-reveal"
        surface="parchment"
        title="Um sistema. Zero ruído."
        tagline="Tokens Tailwind v4, DESIGN.md por marca, React tipado e motion só onde importa. O chrome some — o produto fala."
        primaryAction={{ label: "Abrir catálogo", onClick: onOpenComponents }}
        secondaryAction={{ label: "Ver store", onClick: onOpenStore }}
        media={<TokenStrip />}
      />
    </>
  );
}

function TokenStrip() {
  return (
    <div className="mx-auto flex w-full max-w-[560px] items-center justify-center gap-3 py-4">
      <span className="h-14 flex-1 rounded-ds-pill bg-ds-primary shadow-ds-product" />
      <span className="h-14 w-14 rounded-ds-full bg-ds-primary-focus" />
      <span className="h-14 flex-1 rounded-ds-pill border-2 border-ds-primary bg-transparent" />
    </div>
  );
}
