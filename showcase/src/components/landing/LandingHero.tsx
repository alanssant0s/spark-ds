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
      <div className="relative mx-auto flex max-w-[980px] flex-col items-center text-center">
        <BrandLockup
          size={36}
          className="lp-reveal mb-ds-md justify-center"
          onClick={
            onGoHome
              ? () => {
                  onGoHome();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              : undefined
          }
        />
        <Text variant="hero-display" className="lp-reveal max-w-[16ch] tracking-[-0.04em]">
          Clareza que escala.
        </Text>
        <Text variant="lead" className="lp-reveal mt-ds-sm max-w-[32ch]" style={{ animationDelay: "80ms" }}>
          O design system da Innova — temas reais, densidade operacional e
          componentes React prontos para produto.
        </Text>
        <div className="lp-reveal mt-ds-md flex flex-wrap items-center justify-center gap-ds-sm" style={{ animationDelay: "140ms" }}>
          <Button size="lg" variant="primary" onClick={onOpenComponents}>
            Explorar components
          </Button>
          <Button size="lg" variant="secondary" onClick={onOpenStore}>
            Ver store
          </Button>
        </div>
        <div className="lp-float lp-reveal mt-ds-xxl w-full max-w-[860px]" style={{ animationDelay: "220ms" }}>
          <LumenProductPreview />
        </div>
      </div>
    </section>
  );
}
