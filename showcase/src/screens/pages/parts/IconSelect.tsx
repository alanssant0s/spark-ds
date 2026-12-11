import { Select, type SelectProps } from "@ds";
import { Icon } from "@/components/Icon";

export type IconSelectProps = SelectProps & {
  /** Nome Iconify exibido à esquerda do campo (ex.: `tabler:cpu`). */
  icon: string;
};

/** Select com ícone à esquerda (equivalente ao `input-icon-group` do Paces). */
export function IconSelect({ icon, className, controlClassName, ...selectProps }: IconSelectProps) {
  return (
    <div className="relative">
      <Icon
        name={icon}
        className="pointer-events-none absolute inset-s-3 top-1/2 z-10 -translate-y-1/2 text-lg text-ds-ink-muted-48"
      />
      <Select {...selectProps} className={className} controlClassName={`ps-10 ${controlClassName ?? ""}`} />
    </div>
  );
}
