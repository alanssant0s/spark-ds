import { Card } from "@ds";
import { SITEMAP_GROUPS } from "@/data/pages/sitemap";
import { SitemapTree } from "./parts/SitemapTree";

export default function SitemapScreen() {
  return (
    <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
      {SITEMAP_GROUPS.map((group) => (
        <Card key={group.id}>
          <h5 className="font-ds-text text-ds-body font-bold text-ds-ink uppercase">{group.title}</h5>
          <SitemapTree nodes={group.nodes} />
        </Card>
      ))}
    </div>
  );
}
