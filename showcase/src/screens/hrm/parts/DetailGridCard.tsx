import { Card, Text } from "@ds";
import type { ProfileSection } from "@/data/hrm/profile";

/** Cartão "rótulo acima, valor abaixo" em três colunas (Basic Information, etc.). */
export function DetailGridCard({ section }: { section: ProfileSection }) {
  return (
    <Card title={section.title}>
      <dl className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-3">
        {section.fields.map((field) => (
          <div key={field.label}>
            <dt>
              <Text variant="caption" tone="muted-48" as="span" className="mb-1.5 block font-medium!">
                {field.label}
              </Text>
            </dt>
            <dd className="m-0 font-ds-text text-ds-body text-ds-ink">{field.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
