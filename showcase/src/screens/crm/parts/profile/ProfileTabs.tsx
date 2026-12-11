import { cn } from "@ds/lib/cn";

export type ProfileTabItem<TId extends string> = { id: TId; label: string };

export type ProfileTabsProps<TId extends string> = {
  items: readonly ProfileTabItem<TId>[];
  value: TId;
  onChange: (id: TId) => void;
};

/** Abas do cabeçalho do card "My Account": texto semibold com sublinhado azul na aba ativa, colado na borda do cabeçalho. */
export function ProfileTabs<TId extends string>({ items, value, onChange }: ProfileTabsProps<TId>) {
  return (
    <nav aria-label="Profile sections" role="tablist" className="flex h-full">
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
              "-mb-px inline-flex h-full cursor-pointer items-center border-0 border-b bg-transparent px-4 font-ds-text font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ds-primary-focus",
              active ? "border-ds-primary text-ds-primary" : "border-transparent text-ds-ink hover:text-ds-primary",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
