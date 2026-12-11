import { Icon } from "@/components/Icon";

const TOOL_ICONS = ["chevron-up", "refresh", "x"];

/** Botões redondos do cabeçalho (recolher, atualizar, fechar). */
export function CardHeaderTools() {
  return (
    <div className="flex gap-1">
      {TOOL_ICONS.map((name) => (
        <span key={name} className="inline-flex size-6 items-center justify-center rounded-full bg-ds-surface-pearl text-base text-ds-ink-muted-48">
          <Icon name={`tabler:${name}`} />
        </span>
      ))}
    </div>
  );
}
