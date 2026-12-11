import { useState } from "react";
import { Card, LumenLogo } from "@ds";
import { Icon } from "@/components/Icon";
import { TOUR_FEATURE_CARDS, TOUR_STEPS } from "@/data/plugins/tour";
import { GuidedTour } from "./parts/GuidedTour";
import { ToneButton } from "./parts/ToneButton";

export default function TourScreen() {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-center">
        <div className="w-full lg:w-1/2">
          <div className="mt-7 mb-14 text-center">
            <div className="mb-7 flex justify-center">
              <LumenLogo />
            </div>
            <h5 className="mb-2.5 font-ds-text text-ds-body font-medium text-ds-ink">
              Versatile &amp; Scalable Admin Panel Template
            </h5>
            <p className="text-ds-caption text-ds-ink-muted-48">
              Build modern web applications faster with our feature-rich admin panel. Compatible with multiple frameworks
              and packed with diverse demos, it offers seamless customization and a consistent UI across all your
              projects.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              <ToneButton tone="primary" onClick={() => setTourOpen(true)}>
                <Icon name="tabler:player-play" /> Start Guided Tour
              </ToneButton>
              <a
                href="#plugins-tour"
                data-tour-id="tour-discover"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-ds-sm bg-ds-ink px-4 font-ds-text text-ds-body font-medium text-ds-on-dark hover:opacity-90"
              >
                <Icon name="tabler:compass" /> Discover Features
              </a>
              <a
                href="#plugins-tour"
                data-tour-id="tour-buy"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-ds-sm bg-ds-danger px-4 font-ds-text text-ds-body font-medium text-ds-on-primary hover:opacity-90"
              >
                <Icon name="tabler:shopping-cart" /> Get the Template
              </a>
            </div>
          </div>
        </div>
      </div>
      <div data-tour-id="tour-features" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {TOUR_FEATURE_CARDS.map((feature) => (
          <Card key={feature.id} className="h-full" bodyClassName="p-5">
            <span className="mb-5 flex size-12 items-center justify-center rounded-ds-full bg-ds-secondary text-2xl text-ds-on-primary">
              <Icon name={feature.icon} />
            </span>
            <h4 className="mb-2.5 font-ds-text text-ds-tagline font-semibold text-ds-ink">{feature.title}</h4>
            <p className="mb-5 text-ds-ink-muted-48">{feature.description}</p>
            <a
              href="#plugins-tour"
              className="inline-flex items-center gap-1 font-ds-text font-semibold text-ds-primary hover:text-ds-primary-focus"
            >
              Know more <Icon name="tabler:arrow-right" className="align-middle" />
            </a>
          </Card>
        ))}
      </div>
      <GuidedTour steps={TOUR_STEPS} open={tourOpen} onClose={() => setTourOpen(false)} />
    </div>
  );
}
