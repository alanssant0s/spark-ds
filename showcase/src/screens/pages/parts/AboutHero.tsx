import { Avatar, Button } from "@ds";
import { Icon } from "@/components/Icon";
import { HERO_AVATAR_NAMES, HERO_TRUSTED_LABEL } from "@/data/pages/about";
import { CornerDecoration } from "./CornerDecoration";
import { Highlight } from "./SectionHeading";

/** Faixa de abertura do About us: prova social, título e botão de demo. */
export function AboutHero() {
  return (
    <div className="relative overflow-hidden rounded-ds-xs bg-ds-surface-pearl/50 px-4 lg:px-0">
      <CornerDecoration className="max-h-87.5 w-auto" />
      <div className="relative mx-auto py-8 text-center md:py-18 lg:w-2/3">
        <span className="text-ds-body font-semibold italic text-ds-ink-muted-48">{HERO_TRUSTED_LABEL}</span>
        <div className="mt-5 flex justify-center -space-x-2">
          {HERO_AVATAR_NAMES.map((name) => (
            <Avatar key={name} name={name} size="sm" className="ring-2 ring-ds-canvas transition-all hover:-translate-y-1" />
          ))}
        </div>
        <h1 className="my-7.5 text-3xl font-bold text-ds-ink md:text-4xl md:leading-normal">
          Accelerate Innovation with the <Highlight>AI Control Panel</Highlight> –{" "}
          <span className="italic text-ds-ink-muted-48">Smart.Scalable. Built for the Future.</span>
        </h1>
        <p className="mx-auto mb-7.5 text-ds-body leading-relaxed text-ds-ink-muted-48 lg:max-w-4xl">
          Design, deploy, and manage machine learning models faster than ever. Our AI Control Panel empowers teams to
          collaborate, monitor, and scale securely with intuitive dashboards and cutting-edge analytics.
        </p>
        <Button variant="pearl" href="#!" className="h-10.5 border-transparent bg-ds-surface-pearl font-semibold text-ds-surface-tile-3">
          <Icon name="tabler:phone-ringing" className="text-lg" />
          Get a Demo
        </Button>
      </div>
    </div>
  );
}
