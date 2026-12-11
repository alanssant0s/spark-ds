import { SearchInput } from "@ds";
import { Icon } from "@/components/Icon";
import type { ChatConversation } from "@/data/comms/chat";
import { UserAvatar } from "../parts/UserAvatar";
import { IconTipButton } from "../parts/IconTipButton";
import { TEXT_2XS_CLASS } from "../parts/typography";

export type ConversationListProps = {
  conversations: ChatConversation[];
  activeId: string;
  query: string;
  onQueryChange: (value: string) => void;
  onSelect: (id: string) => void;
  onNewChat: () => void;
};

/** Coluna esquerda do chat: busca, botão de nova conversa e lista de contatos. */
export function ConversationList({ conversations, activeId, query, onQueryChange, onSelect, onNewChat }: ConversationListProps) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-3 border-b border-dashed border-ds-hairline p-5">
        <SearchInput
          size="sm"
          className="grow"
          placeholder="Search here..."
          aria-label="Search conversations"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <IconTipButton icon="tabler:pencil" label="New chat" look="soft" size="md" onClick={onNewChat} className="bg-ds-surface-black! text-ds-on-primary! hover:text-ds-on-primary!" />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
        <ul className="space-y-0.5">
          {conversations.map((conversation) => (
            <li key={conversation.id}>
              <button
                type="button"
                onClick={() => onSelect(conversation.id)}
                aria-current={conversation.id === activeId ? "true" : undefined}
                className={[
                  "block w-full cursor-pointer rounded-ds-xs px-3.75 py-3 text-left transition-colors hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
                  conversation.id === activeId ? "bg-ds-canvas-parchment" : "",
                ].join(" ")}
              >
                <span className="flex justify-between gap-2.5">
                  <span className="flex min-w-0 items-center gap-2.5">
                    <UserAvatar name={conversation.contactName} tone={conversation.avatarTone} size="sm" className="text-sm!" />
                    <span className="min-w-0 overflow-hidden text-start">
                      <span className="block truncate font-semibold text-ds-ink">{conversation.contactName}</span>
                      <span className="block max-w-40 truncate text-ds-fine-print text-ds-ink-muted-48">{conversation.preview}</span>
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end justify-center gap-1.25">
                    <span className="text-ds-fine-print text-ds-ink-muted-48">{conversation.lastSeen}</span>
                    {conversation.unread > 0 ? (
                      <span className={`inline-flex min-w-5 items-center justify-center rounded-ds-xs bg-ds-primary px-1.5 py-1 ${TEXT_2XS_CLASS} font-semibold leading-none text-ds-on-primary`}>
                        {conversation.unread}
                      </span>
                    ) : null}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        {conversations.length === 0 ? (
          <p className="flex items-center gap-2 p-4 text-ds-ink-muted-48">
            <Icon name="tabler:search-off" /> No conversations found
          </p>
        ) : null}
      </div>
    </div>
  );
}
