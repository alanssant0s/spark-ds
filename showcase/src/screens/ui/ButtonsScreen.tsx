import {
  DISABLED_TONES,
  GRADIENT_BUTTONS,
  GRADIENT_CARDS,
  HORIZONTAL_GROUPS,
  ICON_BUTTONS_ROW,
  ICON_BUTTONS_SIZED,
  INPUT_BUTTONS,
  TONE_BUTTON_CARDS,
  VERTICAL_GROUPS,
} from "../../data/ui/buttons";
import { TONE_LABEL } from "../../data/ui/tones";
import { ButtonGroup } from "./parts/ButtonGroup";
import { IconButtonRow, ToneButtonRow } from "./parts/ButtonShowcases";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid, ExampleRow } from "./parts/layout";
import { toneButtonClass, ToneButton } from "./parts/ToneButton";

export default function ButtonsScreen() {
  return (
    <CatalogGrid>
      {TONE_BUTTON_CARDS.map((card) => (
        <CatalogSection key={card.title} title={card.title} description={card.description}>
          <ToneButtonRow tones={card.tones} appearance={card.appearance} rounding={card.rounding} />
        </CatalogSection>
      ))}

      {GRADIENT_CARDS.map((card) => (
        <CatalogSection key={card.title} title={card.title} description={card.description}>
          <ExampleRow>
            {GRADIENT_BUTTONS.map((gradient) => (
              <ToneButton key={gradient.label} appearance="custom" rounding={card.rounding} className={gradient.className}>
                {gradient.label}
              </ToneButton>
            ))}
          </ExampleRow>
        </CatalogSection>
      ))}

      <CatalogSection
        title="Button Sizes"
        description={["Use ", { code: ".btn-lg" }, " or ", { code: ".btn-sm" }, " to quickly create larger or smaller button sizes."]}
      >
        <ExampleRow className="items-center">
          <ToneButton tone="primary" size="lg">
            Large
          </ToneButton>
          <ToneButton tone="info">Normal</ToneButton>
          <ToneButton tone="success" size="sm">
            Small
          </ToneButton>
        </ExampleRow>
      </CatalogSection>

      <CatalogSection
        title="Disabled Buttons"
        description={[
          "Add the ",
          { code: "disabled" },
          " attribute to a ",
          { code: "<button>" },
          " to prevent user interaction and visually indicate an inactive state.",
        ]}
      >
        <ExampleRow>
          {DISABLED_TONES.map((tone) => (
            <ToneButton key={tone} tone={tone} disabled>
              {TONE_LABEL[tone]}
            </ToneButton>
          ))}
        </ExampleRow>
      </CatalogSection>

      <CatalogSection
        title="Block Button"
        description={["Add the ", { code: ".w-full" }, " class to make buttons span the full width of their container."]}
      >
        <div className="space-y-3">
          <ToneButton tone="primary" block>
            Block Button
          </ToneButton>
          <ToneButton tone="success" size="lg" block>
            Block Button
          </ToneButton>
        </div>
      </CatalogSection>

      <CatalogSection
        title="Icon Buttons"
        description="Icon buttons let you create compact controls using only an icon, or pair an icon with text for more clarity in toolbars and action areas."
      >
        <IconButtonRow specs={ICON_BUTTONS_ROW} />
        <div className="mt-5">
          <IconButtonRow specs={ICON_BUTTONS_SIZED} />
        </div>
      </CatalogSection>

      <CatalogSection
        title="Button Tags"
        description={[
          "The ",
          { code: ".btn" },
          " class works with ",
          { code: "<button>" },
          ", ",
          { code: "<a>" },
          ", and ",
          { code: "<input>" },
          " elements, though their appearance may vary slightly by browser.",
        ]}
      >
        <ExampleRow>
          <a href="#ui-buttons" className={toneButtonClass({ tone: "primary" })}>
            Link
          </a>
          <ToneButton tone="primary" type="submit" onClick={(event) => event.preventDefault()}>
            Button
          </ToneButton>
          {INPUT_BUTTONS.map(({ type, value }) => (
            <input
              key={type}
              type={type}
              value={value}
              readOnly
              className={toneButtonClass({ tone: "primary" })}
              onClick={(event) => event.preventDefault()}
            />
          ))}
        </ExampleRow>
      </CatalogSection>

      <CatalogSection
        title="Button Group"
        description={[
          "Use ",
          { code: "inline-flex" },
          " to group buttons inside a single container, allowing them to align neatly side by side or stack vertically with consistent spacing.",
        ]}
      >
        <div className="space-y-3">
          {HORIZONTAL_GROUPS.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-wrap gap-3">
              {row.map((group, groupIndex) => (
                <ButtonGroup key={groupIndex} {...group} />
              ))}
            </div>
          ))}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {VERTICAL_GROUPS.map((group, index) => (
              <div key={index}>
                <ButtonGroup {...group} />
              </div>
            ))}
          </div>
        </div>
      </CatalogSection>
    </CatalogGrid>
  );
}
