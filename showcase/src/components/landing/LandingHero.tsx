import { BrandLockup, Button, Text } from "@innova/design-system";
import { LumenProductPreview } from "./LumenProductPreview";

type LandingHeroProps = {
  onOpenComponents?: () => void;
  onOpenStore?: () => void;
  onGoHome?: () => void;
};

export function LandingHero({
  onOpenComponents,
  onOpenStore,
  onGoHome,
}: LandingHeroProps) {
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-ds-canvas px-6 pb-16 pt-16 md:px-20 md:pb-24 md:pt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(0,102,204,0.08),transparent_60%)]"
      />
      <div className="relative mx-auto flex max-w-[980px] flex-col items-center text-center">
        <BrandLockup
          size={36}
          className="mb-ds-md justify-center"
          onClick={
            onGoHome
              ? () => {
                  onGoHome();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              : undefined
          }
        />
        <Text variant="hero-display" className="max-w-[16ch]">
          Clareza que escala.
        </Text>
        <Text variant="lead" className="mt-ds-sm max-w-[32ch]">
          O design system da Innova — temas reais, densidade operacional e
          componentes React prontos para produto.
        </Text>
        <div className="mt-ds-md flex flex-wrap items-center justify-center gap-ds-sm">
          <Button size="lg" variant="primary" onClick={onOpenComponents}>
            Explorar components
          </Button>
          <Button size="lg" variant="secondary" onClick={onOpenStore}>
            Ver store
          </Button>
        </div>
        <div className="lp-float mt-ds-xxl w-full max-w-[860px]">
          <LumenProductPreview />
        </div>
      </div>
    </section>
  );
}
