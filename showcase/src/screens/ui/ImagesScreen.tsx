import { cn } from "@ds/lib/cn";
import { AVATAR_GROUPS, AVATAR_SIZES, IMAGE_SHAPES } from "../../data/ui/images";
import { Avatar } from "./parts/Avatar";
import { CatalogSection } from "./parts/CatalogSection";
import { Code } from "./parts/Code";
import { PersonPlaceholder } from "./parts/PhotoPlaceholder";
import { CatalogGrid } from "./parts/layout";

const SHAPE_SEED_OFFSET = 1;

function SizeCaption({ size }: { size: number }) {
  return (
    <p className="mt-2.5 mb-4 text-center">
      <Code>{`.size-${size}`}</Code>
    </p>
  );
}

/** Uma linha por tamanho: foto, iniciais sólidas e iniciais suaves. */
function AvatarSizesCard({ title, rounded }: { title: string; rounded: boolean }) {
  return (
    <CatalogSection title={title}>
      <div className="space-y-4">
        {AVATAR_SIZES.map(({ size, initials }) => (
          <div key={size} className="grid grid-cols-3 gap-5">
            <div className="flex flex-col items-center">
              <Avatar kind="photo" seed={size} size={size} rounded={rounded} />
              <SizeCaption size={size} />
            </div>
            <div className="flex flex-col items-center">
              <Avatar kind="solid" tone="primary" label={initials} size={size} rounded={rounded} />
              <SizeCaption size={size} />
            </div>
            <div className="flex flex-col items-center">
              <Avatar kind="soft" tone="primary" label={initials} size={size} rounded={rounded} />
              <SizeCaption size={size} />
            </div>
          </div>
        ))}
      </div>
    </CatalogSection>
  );
}

export default function ImagesScreen() {
  return (
    <div className="space-y-5">
      <CatalogSection title="Shapes" description="Avatars with different sizes and shapes.">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {IMAGE_SHAPES.map(({ className, centered }, index) => (
            <div key={index}>
              <PersonPlaceholder
                seed={index + SHAPE_SEED_OFFSET}
                className={cn(centered && "mx-auto", className)}
              />
            </div>
          ))}
        </div>
      </CatalogSection>

      <CatalogGrid>
        <AvatarSizesCard title="Avatar Sizes" rounded={false} />
        <AvatarSizesCard title="Avatar Sizes with Rounded" rounded />
      </CatalogGrid>

      <CatalogSection title="Avatar Groups">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
          {AVATAR_GROUPS.map(({ size, members }, groupIndex) => (
            <div key={groupIndex} className="flex -space-x-3">
              {members.map((member, memberIndex) => (
                <Avatar key={memberIndex} size={size} stacked {...member} />
              ))}
            </div>
          ))}
        </div>
      </CatalogSection>
    </div>
  );
}
