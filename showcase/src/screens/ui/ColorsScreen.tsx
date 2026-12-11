import {
  ADDITIVE_DESCRIPTION,
  ADDITIVE_SIDES,
  BORDER_COLORS_TITLE,
  BORDER_COLOR_DESCRIPTION,
  BORDER_COLOR_TONES,
  BORDER_OPACITY_DESCRIPTION,
  BORDER_OPACITY_STEPS,
  BORDER_WIDTHS,
  SUBTRACTIVE_DESCRIPTION,
  SUBTRACTIVE_SIDES,
  SWATCH_TONES,
  type BorderOpacityStep,
} from "../../data/ui/colors";
import { cn } from "@ds/lib/cn";
import {
  AdditiveSquare,
  SubtractiveSquare,
  ToneBorderSquare,
  WidthSquare,
} from "./parts/BorderSwatches";
import { CatalogSection } from "./parts/CatalogSection";
import { ColorSwatch } from "./parts/ColorSwatch";
import { ExampleRow } from "./parts/layout";

const opacityBorderClass: Record<BorderOpacityStep["percent"], string> = {
  100: "border-ds-primary",
  75: "border-ds-primary/75",
  50: "border-ds-primary/50",
  25: "border-ds-primary/25",
  10: "border-ds-primary/10",
};

export default function ColorsScreen() {
  return (
    <>
      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-6">
        {SWATCH_TONES.map((tone) => (
          <ColorSwatch key={tone} tone={tone} />
        ))}
      </div>

      <h4 className="my-7.5 font-ds-text text-lg font-bold text-ds-ink">{BORDER_COLORS_TITLE}</h4>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">
        <div className="flex flex-col gap-5">
          <CatalogSection collapsible={false} title="Additive(Add) Border" description={ADDITIVE_DESCRIPTION}>
            <ExampleRow className="gap-7.5">
              {ADDITIVE_SIDES.map((side) => (
                <AdditiveSquare key={side} side={side} />
              ))}
            </ExampleRow>
          </CatalogSection>

          <CatalogSection collapsible={false} title="Border Color" description={BORDER_COLOR_DESCRIPTION}>
            <ExampleRow>
              {BORDER_COLOR_TONES.map((tone, index) => (
                <ToneBorderSquare key={`${tone}-${index}`} tone={tone} />
              ))}
            </ExampleRow>
          </CatalogSection>

          <CatalogSection collapsible={false} title="Border Width Size">
            <ExampleRow>
              {BORDER_WIDTHS.map((width) => (
                <WidthSquare key={width} width={width} />
              ))}
            </ExampleRow>
          </CatalogSection>

          <CatalogSection collapsible={false} title="Border Color opacity" description={BORDER_COLOR_DESCRIPTION}>
            <ExampleRow>
              {BORDER_COLOR_TONES.map((tone, index) => (
                <ToneBorderSquare key={`${tone}-${index}`} tone={tone} soft />
              ))}
            </ExampleRow>
          </CatalogSection>
        </div>

        <div className="flex flex-col gap-5">
          <CatalogSection collapsible={false} title="Subtractive(Remove) Border" description={SUBTRACTIVE_DESCRIPTION}>
            <ExampleRow className="gap-7.5">
              {SUBTRACTIVE_SIDES.map((side) => (
                <SubtractiveSquare key={side} side={side} />
              ))}
            </ExampleRow>
          </CatalogSection>

          <CatalogSection collapsible={false} title="Border Opacity" description={BORDER_OPACITY_DESCRIPTION}>
            <div className="space-y-2.5">
              {BORDER_OPACITY_STEPS.map(({ label, percent }) => (
                <div key={percent} className={cn("border p-2.5", opacityBorderClass[percent])}>
                  {label}
                </div>
              ))}
            </div>
          </CatalogSection>
        </div>
      </div>
    </>
  );
}
