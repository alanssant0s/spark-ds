import {
  ANIMATED_STRIPES_VALUE,
  BACKGROUND_PROGRESS,
  EXAMPLE_VALUES,
  HEIGHT_PROGRESS,
  LONG_LABEL,
  MULTIPLE_PROGRESS,
  PROGRESS_COPY,
  STRIPED_PROGRESS,
} from "@/data/ui2/progress";
import { CardColumn, CardGrid } from "./parts/CardGrid";
import { Code } from "./parts/Code";
import { ProgressFill, ProgressTrack } from "./parts/ProgressTrack";
import { ProgressSteps } from "./parts/ProgressSteps";
import { UiCard } from "./parts/UiCard";

const STACK = "flex flex-col gap-2.5";

export default function ProgressScreen() {
  return (
    <CardGrid columns={2}>
      <CardColumn>
        <UiCard title="Examples" description={PROGRESS_COPY.examples}>
          <div className={STACK}>
            {EXAMPLE_VALUES.map((value) => (
              <ProgressTrack key={value}>
                <ProgressFill value={value} />
              </ProgressTrack>
            ))}
          </div>
        </UiCard>

        <UiCard title="Height" description={PROGRESS_COPY.height}>
          <div className={STACK}>
            {HEIGHT_PROGRESS.map(({ height, tone, value }, index) => (
              <ProgressTrack key={index} height={height}>
                <ProgressFill value={value} tone={tone} />
              </ProgressTrack>
            ))}
          </div>
        </UiCard>

        <UiCard title="Multiple Bars" description={PROGRESS_COPY.multiple}>
          <ProgressTrack>
            {MULTIPLE_PROGRESS.map(({ tone, value }) => (
              <ProgressFill key={tone} value={value} tone={tone} />
            ))}
          </ProgressTrack>
        </UiCard>

        <UiCard
          title="Animated Stripes"
          description={
            <>
              The striped gradient can also be animated. Add <Code>.progress-bar-animated</Code> to{" "}
              <Code>.progress-bar</Code> to animate the stripes right to left via CSS3 animations.
            </>
          }
        >
          <ProgressTrack>
            <ProgressFill value={ANIMATED_STRIPES_VALUE} striped animated />
          </ProgressTrack>
        </UiCard>
      </CardColumn>

      <CardColumn>
        <UiCard
          title="Labels"
          description={
            <>
              Add labels to your progress bars by placing text within the <Code>.progress-bar</Code> .
            </>
          }
        >
          <div className="flex flex-col gap-5">
            <ProgressTrack>
              <ProgressFill value={25} className="text-[11px] text-ds-on-primary">
                25%
              </ProgressFill>
            </ProgressTrack>
            <ProgressTrack>
              <ProgressFill value={10} className="overflow-visible text-left text-[11px] font-medium text-ds-ink">
                {LONG_LABEL}
              </ProgressFill>
            </ProgressTrack>
          </div>
        </UiCard>

        <UiCard title="Backgrounds" description={PROGRESS_COPY.backgrounds}>
          <div className={STACK}>
            {BACKGROUND_PROGRESS.map(({ tone, value }) => (
              <ProgressTrack key={tone}>
                <ProgressFill value={value} tone={tone} />
              </ProgressTrack>
            ))}
          </div>
        </UiCard>

        <UiCard
          title="Striped"
          description={
            <>
              Add <Code>.progress-bar-striped</Code> to any <Code>.progress-bar</Code> to apply a stripe via CSS
              gradient over the progress bar’s background color.
            </>
          }
        >
          <div className={STACK}>
            {STRIPED_PROGRESS.map(({ tone, value }) => (
              <ProgressTrack key={tone}>
                <ProgressFill value={value} tone={tone} striped />
              </ProgressTrack>
            ))}
          </div>
        </UiCard>

        <UiCard title="Steps">
          <ProgressSteps />
        </UiCard>
      </CardColumn>
    </CardGrid>
  );
}
