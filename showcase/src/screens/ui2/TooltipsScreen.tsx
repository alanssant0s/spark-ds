import { Tooltip } from "@ds";
import {
  BASIC_SEGMENTS,
  COLOR_TOOLTIPS,
  DIRECTION_TOOLTIPS,
  DISABLED_COPY_PARTS,
} from "@/data/ui2/tooltips";
import { CardColumn, CardGrid } from "./parts/CardGrid";
import { Code } from "./parts/Code";
import { TipButton } from "./parts/TipButton";
import { UiCard } from "./parts/UiCard";

const BODY_TEXT = "font-ds-text text-ds-body text-ds-ink";

/** Texto compartilhado entre "Disabled Elements" e "Hover Elements" (idêntico no Spark). */
function WrapperExplanation() {
  return (
    <>
      {DISABLED_COPY_PARTS.before}
      <Code>disabled</Code>
      {DISABLED_COPY_PARTS.after}
      <Code>&lt;div&gt;</Code> or <Code>&lt;span&gt;</Code> , ideally made keyboard-focusable using{" "}
      <Code>tabindex="0"</Code> , and override the <Code>pointer-events</Code> on the disabled element.
    </>
  );
}

export default function TooltipsScreen() {
  return (
    <CardGrid columns={2}>
      <CardColumn>
        <UiCard title="Basic" description="Hover over the links below to see tooltips.">
          <p className={BODY_TEXT}>
            {BASIC_SEGMENTS.map((segment, index) =>
              typeof segment === "string" ? (
                segment
              ) : (
                <Tooltip key={index} content={segment.tip}>
                  <button
                    type="button"
                    className="cursor-pointer appearance-none border-0 bg-transparent p-0 font-[inherit] text-ds-primary"
                  >
                    {segment.label}
                  </button>
                </Tooltip>
              ),
            )}
          </p>
        </UiCard>

        <UiCard title="Disabled Elements" description={<WrapperExplanation />}>
          <TipButton label="Disabled Button" tip="Disabled tooltip" disabled />
        </UiCard>

        <UiCard title="Hover Elements" description={<WrapperExplanation />}>
          <TipButton label="Hover to See Info" tip="Tooltip appears on hover only" />
        </UiCard>
      </CardColumn>

      <CardColumn>
        <UiCard
          title="Four Directions"
          description={
            <>
              Hover over the buttons below to see the four tooltip directions: top, right, bottom, and left. Remove
              the <br />
              <Code>[--placement:*]</Code> option to enable automatic positioning.
            </>
          }
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {DIRECTION_TOOLTIPS.map(({ side, label }) => (
              <TipButton key={side} label={label} tip={label} side={side} tone="info" />
            ))}
          </div>
        </UiCard>

        <UiCard title="HTML Tags" description="And with custom HTML added:">
          <TipButton
            label="Tooltip with HTML"
            tone="secondary"
            tip={
              <>
                <em>New</em> <u>Tooltip</u> <b>with</b> <i>HTML</i>
                <br />
                Custom message here!
              </>
            }
          />
        </UiCard>

        <UiCard
          title="Color Tooltips"
          description="Use color tooltips to match your theme and highlight elements with a custom background color."
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {COLOR_TOOLTIPS.map(({ tone, label, tip }) => (
              <TipButton key={tone} label={label} tip={tip} tone={tone} tipTone={tone} />
            ))}
          </div>
        </UiCard>
      </CardColumn>
    </CardGrid>
  );
}
