import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { ToolbarButton, ToolbarGroup, ToolbarSelect } from "@/data/forms/editors";

const BUTTON_CLASS =
  "flex size-6.5 cursor-pointer items-center justify-center rounded-ds-xs text-ds-ink hover:bg-ds-canvas-parchment hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-ds-primary-focus";

export type EditorToolbarProps = {
  groups: readonly ToolbarGroup[];
  onButton: (item: ToolbarButton, colorValue?: string) => void;
  onSelect: (item: ToolbarSelect, value: string) => void;
};

function ToolbarControl({ item, onButton, onSelect }: { item: ToolbarGroup[number] } & Omit<EditorToolbarProps, "groups">) {
  if (item.kind === "select") {
    return (
      <select
        aria-label={item.label}
        defaultValue={item.options[0].value}
        onChange={(event) => onSelect(item, event.target.value)}
        className="h-6.5 min-w-22 rounded-ds-xs border-0 bg-transparent px-2 font-ds-text text-ds-caption text-ds-ink hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
      >
        {item.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  if (item.colorInput) {
    return (
      <label className={cn(BUTTON_CLASS, "relative")} title={item.label}>
        <Icon name={item.icon} className="size-4" />
        <span className="sr-only">{item.label}</span>
        <input
          type="color"
          aria-label={item.label}
          onChange={(event) => onButton(item, event.target.value)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </label>
    );
  }

  return (
    <button
      type="button"
      aria-label={item.label}
      title={item.label}
      className={BUTTON_CLASS}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => onButton(item)}
    >
      <Icon name={item.icon} className="size-4" />
    </button>
  );
}

/** Barra de ferramentas do tema "snow": grupos separados por um respiro. */
export function EditorToolbar({ groups, onButton, onSelect }: EditorToolbarProps) {
  return (
    <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-ds-hairline px-2 py-2">
      {groups.map((group, index) => (
        <div key={index} className="flex items-center gap-0.5">
          {group.map((item) => (
            <ToolbarControl key={item.id} item={item} onButton={onButton} onSelect={onSelect} />
          ))}
        </div>
      ))}
    </div>
  );
}
