import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

export type IconTabItem = {
  id: string;
  label: string;
  icon: string;
};

export type IconTabsProps = {
  items: readonly IconTabItem[];
  value: string;
  onChange: (id: string) => void;
};

/** Abas com ícone (Comments / Task List / Activity). O `Tabs` do DS só aceita texto. */
export function IconTabs({ items, value, onChange }: IconTabsProps) {
  return (
    <div role="tablist" className="flex gap-1 border-b border-ds-hairline">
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
              "inline-flex cursor-pointer items-center gap-2 border-0 border-b bg-transparent px-4 py-2 font-ds-text text-ds-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary",
              active
                ? "border-ds-primary font-semibold text-ds-primary"
                : "border-transparent text-ds-ink hover:text-ds-primary",
            )}
          >
            <Icon name={item.icon} className="size-4" />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
