import {
  COLOR_PLACEHOLDER_TONES,
  PLACEHOLDER_COPY,
  SIZING_PLACEHOLDER_HEIGHTS,
  WIDTH_PLACEHOLDER_SPANS,
} from "@/data/ui2/placeholders";
import { CardGrid } from "./parts/CardGrid";
import { LoadedCard, LoadingCard } from "./parts/PlaceholderCards";
import { PlaceholderBar } from "./parts/PlaceholderBar";
import { UiCard } from "./parts/UiCard";
import { Code } from "./parts/Code";

export default function PlaceholdersScreen() {
  return (
    <CardGrid columns={2}>
      <UiCard title="Placeholders" description={PLACEHOLDER_COPY.intro}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <LoadedCard />
          </div>
          <div className="xl:col-span-5">
            <LoadingCard />
          </div>
        </div>
      </UiCard>

      <UiCard title="Color" description={PLACEHOLDER_COPY.color}>
        <div className="flex flex-col gap-2">
          {COLOR_PLACEHOLDER_TONES.map((tone) => (
            <PlaceholderBar key={tone ?? "default"} tone={tone ?? "default"} className="h-3.5" />
          ))}
        </div>
      </UiCard>

      <UiCard title="Width" description={PLACEHOLDER_COPY.width}>
        <div className="grid grid-cols-12 gap-2">
          {WIDTH_PLACEHOLDER_SPANS.map((span) => (
            <div key={span} className={span}>
              <PlaceholderBar className="h-3.5" />
            </div>
          ))}
        </div>
      </UiCard>

      <UiCard title="Sizing" description={PLACEHOLDER_COPY.sizing}>
        <div className="flex flex-col gap-2">
          {SIZING_PLACEHOLDER_HEIGHTS.map((height) => (
            <PlaceholderBar key={height} className={height} />
          ))}
        </div>
      </UiCard>

      <UiCard title="How it works" description={PLACEHOLDER_COPY.howItWorks}>
        <div className="mb-4 grid grid-cols-2">
          <PlaceholderBar className="h-3.5" />
        </div>
        <div className="grid grid-cols-3">
          <span aria-hidden className="block h-7.5 cursor-wait rounded-ds-sm bg-ds-primary opacity-50" />
        </div>
      </UiCard>

      <UiCard
        title="Animation"
        description={
          <>
            Animate placehodlers with <Code>.animate-pulse</Code> or <Code>.animate-ping</Code> to better convey the
            perception of something being <em>actively</em> loaded.
          </>
        }
      >
        <div className="mb-4">
          <PlaceholderBar pulse className="h-3.5 w-full" />
        </div>
        <span className="relative block h-3.5 w-full overflow-hidden bg-ds-ink-muted-48">
          <span className="absolute inset-0 animate-ping bg-linear-to-r from-ds-ink-muted-48 via-ds-hairline to-ds-hairline" />
        </span>
      </UiCard>
    </CardGrid>
  );
}
