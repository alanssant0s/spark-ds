import type { MailBlock } from "@/data/comms/emails";

/** Renderiza os blocos de corpo de um e-mail (parágrafos, listas, fecho). */
export function MailBody({ blocks }: { blocks: MailBlock[] }) {
  return (
    <div className="text-ds-ink-muted-80">
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <ul key={index} className="mb-4 list-disc ps-8">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "closing") {
          return (
            <div key={index} className="mt-5">
              <p>{block.salutation}</p>
              <p className="font-medium">{block.name}</p>
            </div>
          );
        }
        return (
          <p key={index} className="mb-4">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
