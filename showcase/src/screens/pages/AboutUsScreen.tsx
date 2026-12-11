import type { IconifyJSON } from "@iconify/react";
import { Card } from "@ds";
import { ABOUT_SERVICES, OFFICES, TEAM_MEMBERS } from "@/data/pages/about";
import { AboutHero } from "./parts/AboutHero";
import { OfficeCard } from "./parts/OfficeCard";
import { Highlight, SectionHeading } from "./parts/SectionHeading";
import { ServiceCard } from "./parts/ServiceCard";
import { TeamCard } from "./parts/TeamCard";
import { useIconCollection } from "./parts/useIconCollection";

const loadCircleFlags = () =>
  import("@iconify-json/circle-flags/icons.json").then((module) => ({ default: module.default as IconifyJSON }));

export default function AboutUsScreen() {
  const circleFlags = useIconCollection("circle-flags", loadCircleFlags);

  return (
    <Card bodyClassName="flex flex-col">
      <AboutHero />

      <section className="border-b border-dashed border-ds-hairline py-8 md:py-15">
        <div className="px-3">
          <SectionHeading eyebrow="💼 Tailored Solutions for Every Need" className="mb-8 md:mb-10 lg:mb-15">
            Explore Our Professional <Highlight>Services</Highlight> and Expertise
          </SectionHeading>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-15 md:gap-y-4 lg:grid-cols-3">
            {ABOUT_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-15">
        <div className="px-3">
          <SectionHeading className="mb-8 md:mb-10 lg:mb-15">
            Meet Our <Highlight tone="warning">Dedicated</Highlight> Team
          </SectionHeading>
          <div className="-mx-3 mb-5 flex w-full flex-wrap justify-center">
            {TEAM_MEMBERS.map((member, index) => (
              <div key={member.id} className="mb-5 w-full px-2.5 md:w-1/3 2xl:w-1/5">
                <TeamCard member={member} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-ds-xs border border-dashed border-ds-hairline bg-ds-surface-pearl/25 px-6 py-8 md:px-15 md:py-15">
        <div className="px-3">
          <SectionHeading className="mb-8 md:mb-10 lg:mb-15">
            Expanding Horizons. <Highlight>Empowering</Highlight> Futures
          </SectionHeading>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <OfficeCard key={office.id} office={office} flagsReady={circleFlags !== null} />
            ))}
          </div>
        </div>
      </section>
    </Card>
  );
}
