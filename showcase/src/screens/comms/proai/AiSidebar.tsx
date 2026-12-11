import { Card } from "@ds";
import { AI_MAIN_NAV, AI_RECENT_CONVERSATIONS, AI_WORKSPACES } from "@/data/comms/proAi";
import { NavListItem } from "../parts/NavListItem";

function GroupTitle({ children }: { children: string }) {
  return <h6 className="mb-3 text-xs uppercase text-ds-ink-muted-48">{children}</h6>;
}

export type AiSidebarProps = { activeId: string; onSelect: (id: string) => void };

/** Navegação do Pro AI: ferramentas, workspaces e conversas recentes. */
export function AiSidebar({ activeId, onSelect }: AiSidebarProps) {
  return (
    <Card className="h-full" bodyClassName="overflow-y-auto">
      <div className="mb-9">
        {AI_MAIN_NAV.map((item) => (
          <NavListItem key={item.id} icon={item.icon} label={item.label} active={item.id === activeId} variant="ai" onClick={() => onSelect(item.id)} />
        ))}
      </div>
      <div className="mb-9">
        <GroupTitle>Workspaces</GroupTitle>
        {AI_WORKSPACES.map((item) => (
          <NavListItem key={item.id} icon={item.icon} label={item.label} variant="ai" onClick={() => onSelect(item.id)} />
        ))}
      </div>
      <div>
        <GroupTitle>Recent Conversations</GroupTitle>
        {AI_RECENT_CONVERSATIONS.map((title) => (
          <NavListItem key={title} label={title} variant="ai" onClick={() => onSelect("chat")} />
        ))}
      </div>
    </Card>
  );
}
