import { cn } from "@ds/lib/cn";
import { DEMO_VIDEO_URL, VIDEO_COLUMNS, type VideoRatioSpec } from "../../data/ui/videos";
import { CatalogSection } from "./parts/CatalogSection";
import { CatalogGrid } from "./parts/layout";

function VideoRatioCard({ label, aspectClass }: VideoRatioSpec) {
  const title = `Responsive embed video ${label}`;
  return (
    <CatalogSection title={title}>
      <div className={cn("relative w-full", aspectClass)}>
        <iframe
          src={DEMO_VIDEO_URL}
          title={title}
          loading="lazy"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    </CatalogSection>
  );
}

export default function VideosScreen() {
  return (
    <CatalogGrid>
      {VIDEO_COLUMNS.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-5">
          {column.map((ratio) => (
            <VideoRatioCard key={ratio.label} {...ratio} />
          ))}
        </div>
      ))}
    </CatalogGrid>
  );
}
