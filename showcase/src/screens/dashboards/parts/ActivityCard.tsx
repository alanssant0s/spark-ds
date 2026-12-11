import { Card } from "@ds";
import type { ActivityItem } from "@/data/dashboards/types";
import { CardMenu, type CardMenuProps } from "./CardMenu";
import { IconCircle } from "./IconCircle";

export type ActivityCardProps = {
  items: ActivityItem[];
  menuItems: CardMenuProps["items"];
};

/** "Recent Activity": linha do tempo com conector tracejado dentro de uma área rolável. */
export function ActivityCard({ items, menuItems }: ActivityCardProps) {
  const lastIndex = items.length - 1;
  return (
    <Card className="h-full" title="Recent Activity" actions={<CardMenu items={menuItems} />} bodyClassName="max-h-106.5 overflow-y-auto">
      <ol className="m-0 list-none p-0">
        {items.map((item, index) => (
          <li key={item.id} className="flex gap-x-5">
            <div className="relative">
              {index < lastIndex ? (
                <span aria-hidden className="absolute start-3.5 top-7 bottom-0 border-s border-dashed border-ds-hairline" />
              ) : null}
              <IconCircle icon={item.icon} tone={item.tone} appearance="solid" size="sm" className="relative z-10 size-7.5 text-base" />
            </div>
            <div className="grow pb-7.5">
              <h5 className="mb-1.25 font-ds-secondary leading-normal font-medium text-ds-ink">{item.title}</h5>
              <p className="mb-1.25 font-ds-text text-ds-ink-muted-48">{item.description}</p>
              <span className="font-ds-text text-ds-primary">By {item.author}</span>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
