import { Icon } from "@/components/Icon";

export type IconBadgeProps = {
  icon: string;
  label?: string;
};

/** Círculo com ícone em tom secundário suave (serviços, contatos). */
export function IconBadge({ icon, label }: IconBadgeProps) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ds-secondary-soft text-ds-secondary"
    >
      <Icon name={icon} className="size-5.5" />
    </span>
  );
}
