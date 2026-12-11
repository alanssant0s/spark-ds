import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { OfficeLocation } from "@/data/pages/about";
import { ArrowLink } from "./ArrowLink";

export type OfficeCardProps = {
  office: OfficeLocation;
  /** Conjunto circle-flags já registrado no Iconify. */
  flagsReady: boolean;
};

export function OfficeCard({ office, flagsReady }: OfficeCardProps) {
  return (
    <Card className="h-full p-2.5">
      <span className="mb-5 flex size-12 items-center justify-center overflow-hidden rounded-full bg-ds-surface-pearl">
        {flagsReady ? (
          <Icon name={`circle-flags:${office.flagCode}`} className="size-12" />
        ) : (
          <span className="sr-only">{office.country}</span>
        )}
      </span>
      <h4 className="mb-2.5 text-lg">{office.country}</h4>
      <p className="mb-5 text-ds-body text-ds-ink-muted-48">
        {office.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <ArrowLink>Contact Us</ArrowLink>
    </Card>
  );
}
