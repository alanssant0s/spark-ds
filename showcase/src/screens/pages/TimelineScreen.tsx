import { Card } from "@ds";
import { TIMELINE_SECTIONS } from "@/data/pages/timeline";
import { TimelineEntry } from "./parts/TimelineEntry";

export default function TimelineScreen() {
  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
      {TIMELINE_SECTIONS.map((section) => (
        <Card key={section.id} title={section.title}>
          <ol className="m-0 list-none p-0">
            {section.entries.map((entry, index) => (
              <TimelineEntry
                key={entry.id}
                entry={entry}
                isFirst={index === 0}
                isLast={index === section.entries.length - 1}
              />
            ))}
          </ol>
        </Card>
      ))}
    </div>
  );
}
