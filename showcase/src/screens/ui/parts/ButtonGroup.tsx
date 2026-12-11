import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import {
  GROUP_MENU_LABELS,
  type ButtonGroupSpec,
  type ButtonRounding,
  type GroupOrientation,
} from "../../../data/ui/buttons";
import { MenuDropdown, type MenuEntry } from "./MenuDropdown";
import { ToneButton } from "./ToneButton";

const GROUP_MENU: readonly MenuEntry[] = GROUP_MENU_LABELS.map((label) => ({ kind: "item", label }));
const SOLO_BUTTON_COUNT = 1;
const EDGE_HOVER = "hover:text-ds-primary";

/** Arredondamento só nas pontas do grupo, conforme a posição e a orientação. */
function groupRounding(index: number, total: number, orientation: GroupOrientation): ButtonRounding {
  if (total === SOLO_BUTTON_COUNT) return "default";
  const isFirst = index === 0;
  const isLast = index === total - 1;
  if (!isFirst && !isLast) return "none";
  if (orientation === "vertical") return isFirst ? "no-bottom" : "no-top";
  return isFirst ? "no-end" : "no-start";
}

/** Grupo de botões (`inline-flex` / `inline-flex flex-col`), com botão ativo e menu opcionais. */
export function ButtonGroup({ labels, orientation = "horizontal", activeIndex, dropdownLabel }: ButtonGroupSpec) {
  const total = labels.length + (dropdownLabel ? 1 : 0);

  return (
    <div
      role="group"
      className={cn("inline-flex", orientation === "vertical" && "flex-col")}
    >
      {labels.map((label, index) => (
        <ToneButton
          key={`${label}-${index}`}
          tone={index === activeIndex ? "primary" : "light"}
          rounding={groupRounding(index, total, orientation)}
          className={index === activeIndex ? undefined : EDGE_HOVER}
        >
          {label}
        </ToneButton>
      ))}
      {dropdownLabel ? (
        <MenuDropdown
          entries={GROUP_MENU}
          renderToggle={(toggle) => (
            <ToneButton
              tone="light"
              rounding={groupRounding(total - 1, total, orientation)}
              className={EDGE_HOVER}
              {...toggle}
            >
              {dropdownLabel}
              <Icon name="tabler:chevron-down" />
            </ToneButton>
          )}
        />
      ) : null}
    </div>
  );
}
