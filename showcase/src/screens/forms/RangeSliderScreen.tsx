import { RANGE_SLIDER_INTRO, SLIDER_ROWS } from "@/data/forms/rangeSlider";
import { CardStack, DocRow, DocRows, FormCard } from "./parts/layout";
import { renderSliderExample } from "./parts/slider/SliderExamples";

/** form-range-slider: exemplos do noUiSlider reproduzidos com um slider local. */
export default function RangeSliderScreen() {
  return (
    <CardStack>
      <FormCard title="Examples" description={RANGE_SLIDER_INTRO}>
        <DocRows>
          {SLIDER_ROWS.map((row) => (
            <DocRow key={row.id} title={row.title} description={row.description} wideControl>
              {renderSliderExample(row.id, row.title)}
            </DocRow>
          ))}
        </DocRows>
      </FormCard>
    </CardStack>
  );
}
