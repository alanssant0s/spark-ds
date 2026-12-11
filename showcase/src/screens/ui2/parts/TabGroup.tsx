import { useId, useState } from "react";
import { cn } from "@ds/lib/cn";
import type { TabGroupConfig } from "@/data/ui2/tabs";
import { TabNav } from "./TabNav";
import { TabPanel } from "./TabPanel";

export type TabGroupProps = Omit<TabGroupConfig, "title" | "description">;

/** Abas completas: navegação + painel, no topo ou ao lado (esquerda/direita). */
export function TabGroup({
  items,
  defaultId,
  variant,
  tone,
  placement = "top",
  display,
  justified,
}: TabGroupProps) {
  const idPrefix = useId();
  const [activeId, setActiveId] = useState(defaultId);
  const active = items.find((item) => item.id === activeId) ?? items[0];

  const nav = (
    <TabNav
      items={items}
      activeId={activeId}
      onSelect={setActiveId}
      variant={variant}
      tone={tone}
      display={display}
      justified={justified}
      idPrefix={idPrefix}
    />
  );
  const panel = (
    <div className={cn(placement === "top" ? "mt-5" : "md:col-span-3")}>
      <TabPanel item={active} idPrefix={idPrefix} />
    </div>
  );

  if (placement === "top") {
    return (
      <div>
        {nav}
        {panel}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
      {placement === "left" ? nav : null}
      {panel}
      {placement === "right" ? nav : null}
    </div>
  );
}
