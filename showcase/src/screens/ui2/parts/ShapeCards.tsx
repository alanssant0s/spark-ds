import { cn } from "@ds/lib/cn";
import {
  HEIGHT_SAMPLES,
  OBJECT_FIT_MODES,
  OVERFLOW_SAMPLES,
  RADIUS_SAMPLES,
  RADIUS_SIZE_SAMPLES,
  SELECT_SAMPLES,
  SHADOW_SAMPLES,
  UTILITY_COPY,
  Z_INDEX_LAYERS,
  type ObjectFitMode,
  type RadiusSample,
} from "@/data/ui2/utilities";
import { ArtTile } from "./ArtTile";
import { Code } from "./Code";
import { UiCard } from "./UiCard";

const TEXT = "font-ds-text text-ds-body text-ds-ink";

function RadiusCard({ title, description, samples }: { title: string; description: string; samples: readonly RadiusSample[] }) {
  return (
    <UiCard title={title} description={description}>
      <div className="flex flex-wrap items-center gap-3">
        {samples.map(({ key, className }) => (
          <ArtTile key={key} className={className} />
        ))}
      </div>
    </UiCard>
  );
}

export const BorderRadiusCard = () => (
  <RadiusCard title="Border Radius" description={UTILITY_COPY.borderRadius} samples={RADIUS_SAMPLES} />
);
export const BorderRadiusSizeCard = () => (
  <RadiusCard title="Border Radius Size" description={UTILITY_COPY.borderRadiusSize} samples={RADIUS_SIZE_SAMPLES} />
);

export function UserSelectCard() {
  return (
    <UiCard title="Border Radius Size" description={UTILITY_COPY.userSelect}>
      {SELECT_SAMPLES.map(({ key, label, className }) => (
        <p key={key} className={cn("mb-4 last:mb-0", TEXT, className)}>
          {label}
        </p>
      ))}
    </UiCard>
  );
}

export function OverflowCard() {
  return (
    <UiCard
      title="Overflow"
      description={
        <>
          Adjust the <Code>overflow</Code> property on the fly with four default values and classes. These classes are
          not responsive by default.
        </>
      }
    >
      <div className="grid grid-cols-4 items-center gap-7.5">
        {OVERFLOW_SAMPLES.map(({ key, code, text, className }) => (
          <div key={key} className={cn("h-25 bg-ds-canvas-parchment p-5", className)}>
            <p className={cn("m-0 break-words", TEXT)}>
              This is an example of using <Code>{code}</Code> {text}
            </p>
          </div>
        ))}
      </div>
    </UiCard>
  );
}

export function ShadowsCard() {
  return (
    <UiCard title="Shadows" description={UTILITY_COPY.shadows}>
      <div className="flex flex-col gap-y-3">
        {SHADOW_SAMPLES.map(({ key, label, className }) => (
          <div key={key} className={cn("rounded-ds-xs p-3", TEXT, className)}>
            {label}
          </div>
        ))}
      </div>
    </UiCard>
  );
}

export function HeightCard() {
  return (
    <UiCard title="Height" description={UTILITY_COPY.height}>
      <div className="flex h-63.75 flex-wrap items-start gap-5">
        {HEIGHT_SAMPLES.map(({ key, label, className }) => (
          <div key={key} className={cn("bg-ds-surface-pearl p-3", TEXT, className)}>
            {label}
          </div>
        ))}
      </div>
    </UiCard>
  );
}

/** Como cada `object-fit` ajusta uma imagem 3:2 numa caixa quadrada (emulado com `preserveAspectRatio`). */
const fitAspect: Record<ObjectFitMode, string> = {
  contain: "xMidYMid meet",
  cover: "xMidYMid slice",
  fill: "none",
  "scale-down": "xMidYMid meet",
  none: "xMidYMid meet",
};

function FitSample({ mode }: { mode: ObjectFitMode }) {
  return (
    <div className="size-12 overflow-hidden rounded-ds-xs border border-ds-hairline">
      <svg
        viewBox="0 0 24 16"
        preserveAspectRatio={fitAspect[mode]}
        role="img"
        aria-label={`object-${mode} sample`}
        className={cn("block bg-ds-info/40", mode === "none" ? "-ms-3 -mt-1 h-16 w-24 max-w-none" : "size-full")}
      >
        <polygon points="0,16 7,5 12,11 16,3 24,16" className="fill-ds-ink-muted-80" />
      </svg>
    </div>
  );
}

export function ObjectFitCard() {
  return (
    <UiCard title="Object Fit" description={UTILITY_COPY.objectFit}>
      <div className="flex flex-wrap items-start gap-5 text-center">
        {OBJECT_FIT_MODES.map((mode) => (
          <div key={mode} className="mx-auto flex flex-col items-center">
            <FitSample mode={mode} />
            <p className="mt-1 mb-0">
              <Code>{`.object-${mode}`}</Code>
            </p>
          </div>
        ))}
      </div>
    </UiCard>
  );
}

export function ZIndexCard() {
  return (
    <UiCard title="Z-index" description={UTILITY_COPY.zIndex}>
      <div className="relative z-10 h-55 opacity-10">
        {Z_INDEX_LAYERS.map(({ key, className }) => (
          <div key={key} className={cn("absolute rounded-ds-lg p-18", className)} />
        ))}
      </div>
    </UiCard>
  );
}
