import { Card } from "@ds";
import { FILE_CATEGORIES, FILE_NAV } from "@/data/comms/files";
import { NavListItem } from "../parts/NavListItem";
import { ToneBadge } from "../parts/ToneBadge";
import { toneButtonClass } from "../parts/ToneButton";
import { TONE_TEXT_CLASS } from "../parts/UserAvatar";

export type FileSidebarProps = { activeId: string; onSelect: (id: string) => void };

/** Coluna esquerda do gerenciador: upload, locais e categorias. */
export function FileSidebar({ activeId, onSelect }: FileSidebarProps) {
  return (
    <Card className="h-full">
      <button type="button" className={toneButtonClass({ tone: "danger", block: true })}>
        Upload Files
      </button>
      <nav aria-label="Files" className="mt-5 flex flex-col">
        {FILE_NAV.map((item) => (
          <NavListItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={item.id === activeId}
            onClick={() => onSelect(item.id)}
            trailing={item.count ? <ToneBadge tone="danger" variant="soft">{item.count}</ToneBadge> : undefined}
          />
        ))}
        <div className="mt-2.5 px-3 py-2 text-ds-caption font-medium tracking-wider">Categories</div>
        {FILE_CATEGORIES.map((category) => (
          <NavListItem
            key={category.id}
            icon="tabler:chart-donut"
            iconClassName={TONE_TEXT_CLASS[category.tone]}
            label={category.label}
            small
            onClick={() => onSelect(category.id)}
          />
        ))}
      </nav>
    </Card>
  );
}
