import { Select, type SelectProps } from "@ds";
import { Icon } from "@/components/Icon";

export type IconSelectProps = SelectProps & {
  /** Nome Iconify exibido dentro do campo, à esquerda. */
  icon: string;
};

/** `Select` do DS com o ícone à esquerda (`input-icon-group` do Spark). */
export function IconSelect({ icon, className = "", controlClassName = "", ...props }: IconSelectProps) {
  return (
    <div className="relative">
      <Icon name={icon} className="pointer-events-none absolute top-1/2 left-3 z-[1] -translate-y-1/2 text-lg text-ds-ink-muted-48" />
      <Select {...props} className={className} controlClassName={`pl-9! ${controlClassName}`} />
    </div>
  );
}
