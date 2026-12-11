import { MASONRY_POSTS } from "@/data/plugins/masonry";
import { MasonryCard } from "./parts/MasonryCard";
import { MasonryGrid } from "./parts/MasonryGrid";

/** 12px = `-mx-3` do contêiner; 20px = `mb-base` de cada item. */
const GUTTER_PX = 12;
const ROW_GAP_PX = 20;

/** Masonry: 1 coluna no mobile, 2 em `md`, 4 em `xl`, cada item na coluna mais curta. */
export default function MasonryScreen() {
  return (
    <MasonryGrid gutter={GUTTER_PX} rowGap={ROW_GAP_PX}>
      {MASONRY_POSTS.map((post) => (
        <MasonryCard key={post.id} post={post} />
      ))}
    </MasonryGrid>
  );
}
