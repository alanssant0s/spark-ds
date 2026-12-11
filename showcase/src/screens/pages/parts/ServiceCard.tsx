import type { AboutService } from "@/data/pages/about";
import { ArrowLink } from "./ArrowLink";
import { IconBadge } from "./IconBadge";

export type ServiceCardProps = {
  service: AboutService;
};

/** Item de serviço centralizado: ícone, título, texto e link. */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="p-4 text-center md:p-6">
      <div className="mb-5 flex justify-center">
        <IconBadge icon={service.icon} />
      </div>
      <h4 className="mb-2.5 text-lg">{service.title}</h4>
      <p className="mb-5 text-ds-body text-ds-ink-muted-48">{service.description}</p>
      <ArrowLink center>Know more</ArrowLink>
    </article>
  );
}
