import { GROW_SWATCHES, SPINNER_COLOR_TONES, SPINNER_SIZE_PAIRS } from "@/data/ui2/spinners";
import { CardColumn, CardGrid } from "./parts/CardGrid";
import { Code } from "./parts/Code";
import { SpinnerButtons } from "./parts/SpinnerButtons";
import { GrowSpinner, RingSpinner } from "./parts/Spinners";
import { UiCard } from "./parts/UiCard";

export default function SpinnersScreen() {
  return (
    <CardGrid columns={2}>
      <CardColumn>
        <UiCard title="Border Spinner" description="Use border spinners as lightweight loading indicators.">
          <RingSpinner />
        </UiCard>

        <UiCard
          title="Colors"
          description={
            <>
              These spinners use border color utilities like <Code>.border-primary</Code> ,{" "}
              <Code>.border-success</Code> , or <Code>.border-danger</Code> to display different color variations.
              Each spinner’s top border is transparent to create a smooth rotating effect.
            </>
          }
        >
          <div className="flex flex-wrap items-center gap-5">
            {SPINNER_COLOR_TONES.map((tone) => (
              <RingSpinner key={tone} tone={tone} />
            ))}
          </div>
        </UiCard>

        <UiCard
          title="Alignment"
          description={
            <>
              These spinners use simple utility classes like <Code>animate-spin</Code> , <Code>border-dark</Code> ,
              and <Code>border-t-transparent</Code> to create a rotating loading indicator. The{" "}
              <Code>rounded-full</Code> class keeps the spinner perfectly circular and neatly aligned.
            </>
          }
        >
          <div className="flex items-center">
            <strong className="font-ds-text text-ds-body font-semibold text-ds-ink">Loading...</strong>
            <RingSpinner className="ms-auto" />
          </div>
          <div className="mt-5 flex items-center justify-center">
            <RingSpinner />
          </div>
        </UiCard>

        <UiCard title="Buttons Spinner">
          <SpinnerButtons />
        </UiCard>
      </CardColumn>

      <CardColumn>
        <UiCard
          title="Growing Spinner"
          description="A simple growing spinner built with Tailwind CSS. You can easily change its size, color, and alignment using utility classes."
        >
          <div className="flex items-center justify-start">
            <GrowSpinner />
          </div>
        </UiCard>

        <UiCard
          title="Color Growing Spinner"
          description={
            <>
              These growing spinners use different background color classes to display various color themes. You can
              apply any color class like <Code>.bg-primary</Code> , <Code>.bg-success</Code> , or{" "}
              <Code>.bg-warning</Code> to customize the spinner appearance.
            </>
          }
        >
          <div className="flex flex-wrap items-center gap-5">
            {GROW_SWATCHES.map(({ key, className }) => (
              <GrowSpinner key={key} color={className} />
            ))}
          </div>
        </UiCard>

        <UiCard title="Size">
          <div className="grid gap-5 md:grid-cols-2">
            {SPINNER_SIZE_PAIRS.map(({ key, ringSize, ringBorder, ringTone, growSize, growClassName }) => (
              <div key={key} className="flex items-center gap-5">
                <RingSpinner tone={ringTone} size={ringSize} border={ringBorder} />
                <GrowSpinner size={growSize} color={growClassName} />
              </div>
            ))}
          </div>
        </UiCard>
      </CardColumn>
    </CardGrid>
  );
}
