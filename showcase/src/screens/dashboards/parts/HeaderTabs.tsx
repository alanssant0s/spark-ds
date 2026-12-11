import { cn } from "@ds/lib/cn";

export type HeaderTab = { id: string; label: string };

export type HeaderTabsProps = {
  items: HeaderTab[];
  value: string;
  onChange: (id: string) => void;
  /** Rótulo acessível do conjunto de abas. */
  label: string;
};

/**
 * Abas do cabeçalho de cartão do Spark (`nav-tabs`): botões de 52px que vazam
 * 15px acima e abaixo do cabeçalho (margem negativa) e marcam a ativa com a linha primária.
 */
export function HeaderTabs({ items, value, onChange, label }: HeaderTabsProps) {
  return (
    <div role="tablist" aria-label={label} className="-my-3.75 -me-3 flex items-center gap-2">
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "-mb-1 cursor-pointer appearance-none border-0 border-b bg-transparent px-3 py-3.75 font-ds-text font-medium transition-colors",
              active
                ? "border-ds-primary text-ds-primary"
                : "border-transparent text-[color:var(--color-ds-body)] hover:text-ds-primary",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
