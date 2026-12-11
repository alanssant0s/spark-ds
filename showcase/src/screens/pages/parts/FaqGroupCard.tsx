import { Accordion, Card } from "@ds";
import type { FaqGroup } from "@/data/pages/faq";

export type FaqGroupCardProps = {
  group: FaqGroup;
};

/** Cartão de um grupo de perguntas; cada pergunta é um `Accordion`. */
export function FaqGroupCard({ group }: FaqGroupCardProps) {
  return (
    <Card title={group.title} description={group.description}>
      {/* Um Accordion por pergunta: os itens ficam separados e abrem de forma independente, como no Paces. */}
      <div className="flex flex-col gap-2">
        {group.entries.map((entry) => (
          <Accordion
            key={entry.id}
            className="rounded-ds-md"
            items={[{ id: entry.id, title: entry.question, content: entry.answer }]}
          />
        ))}
      </div>
    </Card>
  );
}
