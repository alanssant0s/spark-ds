import { Card } from "@ds";
import { CLIPBOARD_EXAMPLES } from "@/data/plugins/clipboard";
import { ClipboardExampleCard } from "./parts/ClipboardExampleCard";

export default function ClipboardScreen() {
  return (
    <Card title="Examples">
      <div className="grid gap-5 xl:grid-cols-2">
        {CLIPBOARD_EXAMPLES.map((example) => (
          <ClipboardExampleCard key={example.id} example={example} />
        ))}
      </div>
    </Card>
  );
}
