import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TabItem = {
  id: string;
  label: string;
};

export type TabsProps = {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
};

export function Tabs({ items, value, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn("flex gap-1 border-b border-ds-hairline", className)}
    >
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
              // Hosts sem preflight (AdSpark): <button> nativo vem com fundo cinza e anel grosso.
              "-mb-px min-h-11 cursor-pointer appearance-none border-0 border-b-2 bg-transparent px-3 py-2 font-ds-text text-ds-button-utility tracking-[-0.224px] transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary",
              active
                ? "border-ds-primary font-medium text-ds-ink"
                : "border-transparent text-ds-ink-muted-80 hover:text-ds-ink",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export type TabPanelProps = {
  when: string;
  active: string;
  children: ReactNode;
  className?: string;
};

export function TabPanel({ when, active, children, className }: TabPanelProps) {
  if (when !== active) return null;
  return (
    <div role="tabpanel" className={className}>
      {children}
    </div>
  );
}
