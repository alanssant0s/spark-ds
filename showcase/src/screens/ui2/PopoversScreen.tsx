import {
  CUSTOM_POPOVERS,
  DIRECTION_POPOVERS,
  DISABLED_POPOVER_BODY,
  HOVER_POPOVER,
  SUPPORT_POPOVER,
  TIPS_POPOVER,
} from "@/data/ui2/popovers";
import { CardColumn, CardGrid } from "./parts/CardGrid";
import { DisabledPopover, PaperPopover } from "./parts/PaperPopover";
import { RichPopover } from "./parts/RichPopover";
import { UiCard } from "./parts/UiCard";

const BUTTON_ROW = "flex flex-wrap items-center gap-2.5";

export default function PopoversScreen() {
  return (
    <CardGrid columns={2}>
      <CardColumn>
        <UiCard title="Simple Popover">
          <PaperPopover {...SUPPORT_POPOVER} />
        </UiCard>

        <UiCard title="Hover">
          <RichPopover {...HOVER_POPOVER} trigger="hover" />
        </UiCard>

        <UiCard title="Custom Popovers">
          <div className={BUTTON_ROW}>
            {CUSTOM_POPOVERS.map((popover) => (
              <RichPopover key={popover.label} {...popover} trigger="click" colored />
            ))}
          </div>
        </UiCard>
      </CardColumn>

      <CardColumn>
        <UiCard title="Dismiss on Next Click">
          <PaperPopover {...TIPS_POPOVER} />
        </UiCard>

        <UiCard title="Four Directions">
          <div className={BUTTON_ROW}>
            {DIRECTION_POPOVERS.map((popover) => (
              <PaperPopover key={popover.label} {...popover} />
            ))}
          </div>
        </UiCard>

        <UiCard title="Disabled Elements">
          <DisabledPopover label="Disabled Button" body={DISABLED_POPOVER_BODY} />
        </UiCard>
      </CardColumn>
    </CardGrid>
  );
}
