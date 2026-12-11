import { useMemo, useState } from "react";
import { Button, Card, Modal, SearchInput } from "@ds";
import {
  GALLERY_CATEGORY_LABEL,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryFilter,
  type GalleryItem,
} from "@/data/pages/gallery";
import { FilterPills } from "./parts/FilterPills";
import { GalleryPlaceholder, GalleryTile } from "./parts/GalleryTile";

function matchesQuery(item: GalleryItem, query: string): boolean {
  return GALLERY_CATEGORY_LABEL[item.category].toLowerCase().includes(query.trim().toLowerCase());
}

export default function GalleryScreen() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const visibleItems = useMemo(
    () =>
      GALLERY_ITEMS.filter(
        (item) => (filter === "all" || item.category === filter) && matchesQuery(item, query),
      ),
    [filter, query],
  );

  const openIndex = visibleItems.findIndex((item) => item.id === openId);
  const openItem = openIndex >= 0 ? visibleItems[openIndex] : null;
  const step = (delta: number) => {
    if (!visibleItems.length) return;
    const next = (openIndex + delta + visibleItems.length) % visibleItems.length;
    setOpenId(visibleItems[next].id);
  };

  return (
    <>
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-ds-hairline px-5 py-3">
          <div className="w-46.25">
            <SearchInput
              size="md"
              placeholder="Search..."
              aria-label="Search gallery"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <FilterPills label="Filter gallery" options={GALLERY_FILTERS} value={filter} onChange={setFilter} />
        </div>
        <div className="p-5">
          {visibleItems.length === 0 ? (
            <p className="py-10 text-center font-ds-text text-ds-body text-ds-ink-muted-48">No images found.</p>
          ) : (
            <div className="columns-1 gap-3 md:columns-2 lg:columns-5">
              {visibleItems.map((item) => (
                <div key={item.id} className="mb-3 break-inside-avoid">
                  <GalleryTile item={item} onView={(picked) => setOpenId(picked.id)} />
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      <Modal
        open={openItem !== null}
        onClose={() => setOpenId(null)}
        title={openItem ? GALLERY_CATEGORY_LABEL[openItem.category] : ""}
        description={openItem ? `Image ${openIndex + 1} of ${visibleItems.length}` : undefined}
        footer={
          <>
            <Button variant="pearl" onClick={() => step(-1)}>
              Previous
            </Button>
            <Button onClick={() => step(1)}>Next</Button>
          </>
        }
      >
        {openItem ? <GalleryPlaceholder item={openItem} className="mx-auto max-h-[60vh] rounded-ds-md" /> : null}
      </Modal>
    </>
  );
}
