import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { ButtonRounding, ButtonSize } from "../../../data/ui/buttons";
import type { DropdownIconName, DropdownSize, DropdownSpec } from "../../../data/ui/dropdowns";
import { MenuDropdown, type MenuToggleProps } from "./MenuDropdown";
import { ToneButton } from "./ToneButton";

const DEFAULT_ICON: DropdownIconName = "tabler:chevron-down";
const OPEN_ROTATING_ICON: DropdownIconName = "tabler:chevron-down";

const buttonSize: Record<DropdownSize, ButtonSize> = { sm: "sm", md: "md", xl: "xl" };
const compactSize: Record<DropdownSize, ButtonSize> = { sm: "sm-compact", md: "md-compact", xl: "xl-compact" };

/** Ícone da seta; a seta para baixo gira meia volta com o menu aberto. */
function ToggleIcon({ name, open }: { name: DropdownIconName; open: boolean }) {
  const rotates = name === OPEN_ROTATING_ICON;
  return <Icon name={name} className={cn("text-base transition-transform", rotates && open && "rotate-180")} />;
}

type SegmentProps = Pick<DropdownSpec, "tone" | "appearance" | "size" | "darkLightText">;

function segmentRounding(split: DropdownSpec["split"], isToggle: boolean): ButtonRounding {
  if (!split) return "default";
  const toggleAtEnd = split === "end";
  if (isToggle) return toggleAtEnd ? "no-start" : "no-end";
  return toggleAtEnd ? "no-end" : "no-start";
}

type SingleButtonProps = SegmentProps & {
  label: string;
  icon: DropdownIconName | null;
  iconPosition: "start" | "end";
  toggle: MenuToggleProps;
  open: boolean;
};

function SingleButton({ label, tone, appearance, darkLightText, size = "md", icon, iconPosition, toggle, open }: SingleButtonProps) {
  const iconNode = icon ? <ToggleIcon name={icon} open={open} /> : null;
  return (
    <ToneButton tone={tone} appearance={appearance} size={buttonSize[size]} mutedLightText={!darkLightText} {...toggle}>
      {iconPosition === "start" ? iconNode : null}
      {label}
      {iconPosition === "end" ? iconNode : null}
    </ToneButton>
  );
}

type SplitButtonProps = SegmentProps & Pick<DropdownSpec, "label" | "split"> & {
  icon: DropdownIconName;
  toggle: MenuToggleProps;
  open: boolean;
};

/** Botão de ação + botão-seta que abre o menu. */
function SplitButton({ label, tone, appearance, darkLightText, size = "md", split, icon, toggle, open }: SplitButtonProps) {
  const action = (
    <ToneButton
      key="action"
      tone={tone}
      appearance={appearance}
      mutedLightText={!darkLightText}
      size={buttonSize[size]}
      rounding={segmentRounding(split, false)}
    >
      {label}
    </ToneButton>
  );
  const arrow = (
    <ToneButton
      key="arrow"
      tone={tone}
      appearance={appearance}
      mutedLightText={!darkLightText}
      size={compactSize[size]}
      rounding={segmentRounding(split, true)}
      aria-label={`${label}: abrir menu`}
      {...toggle}
    >
      <ToggleIcon name={icon} open={open} />
    </ToneButton>
  );
  return <>{split === "start" ? [arrow, action] : [action, arrow]}</>;
}

/** Botão (simples ou dividido) com o menu do Paces, montado a partir de um `DropdownSpec`. */
export function DropdownButton({
  label,
  tone,
  appearance,
  darkLightText,
  size,
  entries,
  placement,
  openOn,
  autoClose,
  dark,
  icon = DEFAULT_ICON,
  iconPosition = "end",
  split,
}: DropdownSpec) {
  return (
    <MenuDropdown
      entries={entries}
      placement={placement}
      openOn={openOn}
      autoClose={autoClose}
      dark={dark}
      renderToggle={(toggle, open) =>
        split ? (
          <SplitButton
            label={label}
            tone={tone}
            appearance={appearance}
            darkLightText={darkLightText}
            size={size}
            split={split}
            icon={icon ?? DEFAULT_ICON}
            toggle={toggle}
            open={open}
          />
        ) : (
          <SingleButton
            label={label}
            tone={tone}
            appearance={appearance}
            darkLightText={darkLightText}
            size={size}
            icon={icon}
            iconPosition={iconPosition}
            toggle={toggle}
            open={open}
          />
        )
      }
    />
  );
}
