import type { SelectOption } from "@ds";
import type { OptionGroup } from "@/data/forms/optionGroups";

const GROUP_PREFIX = "__group__:";

/**
 * O `Select` do DS não tem `optgroup`: o título de cada grupo vira uma opção
 * desabilitada (cabeçalho) seguida dos itens do grupo.
 */
export function flattenGroups(groups: readonly OptionGroup[]): SelectOption[] {
  return groups.flatMap((group) => [
    { value: `${GROUP_PREFIX}${group.label}`, label: group.label, disabled: true },
    ...group.options.map((option) => ({
      value: option.value,
      label: option.label,
      disabled: group.disabled || option.disabled,
    })),
  ]);
}

/** Todas as opções selecionáveis dos grupos, em ordem, sem os cabeçalhos. */
export function selectableOptions(groups: readonly OptionGroup[]): SelectOption[] {
  return flattenGroups(groups).filter((option) => !option.value.startsWith(GROUP_PREFIX));
}
