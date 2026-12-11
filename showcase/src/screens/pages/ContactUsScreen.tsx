import { Card } from "@ds";
import { CONTACT_INFO } from "@/data/pages/contact";
import { ContactForm } from "./parts/ContactForm";
import { IconBadge } from "./parts/IconBadge";
import { MapPlaceholder } from "./parts/MapPlaceholder";
import { Highlight, SectionHeading } from "./parts/SectionHeading";

export default function ContactUsScreen() {
  return (
    <Card>
      <div className="rounded-ds-md bg-ds-canvas-parchment p-2.5">
        <MapPlaceholder place="Eiffel Tower" />
      </div>

      <div className="py-15">
        <SectionHeading eyebrow="📩 We’re here to help" className="mb-7.5 lg:mb-15">
          Get in Touch with <Highlight tone="warning">Our Team</Highlight>
        </SectionHeading>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="flex flex-col gap-15 p-7.5">
            {CONTACT_INFO.map((block) => (
              <div key={block.id} className="flex gap-5">
                <IconBadge icon={block.icon} />
                <div>
                  <span className="font-ds-text text-ds-body text-ds-ink-muted-48">{block.label}</span>
                  {block.lines.map((line, index) => (
                    <h5
                      key={line}
                      className={`font-ds-text text-ds-body font-semibold text-ds-ink ${index === 0 ? "my-2.5" : ""}`}
                    >
                      {line}
                    </h5>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </Card>
  );
}
