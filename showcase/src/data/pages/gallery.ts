/** Dados da página `pages-gallery`. */

export type GalleryCategoryId = "machine-learning" | "computer-vision" | "nlp" | "robotics";

export type GalleryFilter = "all" | GalleryCategoryId;

/** Proporção do placeholder; imita as alturas variadas das fotos do Spark. */
export type GalleryAspect = "aspect-3/5" | "aspect-2/3" | "aspect-3/4" | "aspect-4/5" | "aspect-1/1" | "aspect-4/3";

export type GalleryTone = "primary" | "secondary" | "success" | "warning" | "danger" | "info";

export type GalleryItem = {
  id: string;
  category: GalleryCategoryId;
  aspect: GalleryAspect;
  tone: GalleryTone;
};

export const GALLERY_CATEGORY_LABEL: Record<GalleryCategoryId, string> = {
  "machine-learning": "Machine Learning",
  "computer-vision": "Computer Vision",
  nlp: "NLP",
  robotics: "Robotics",
};

export const GALLERY_FILTERS: readonly { value: GalleryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "machine-learning", label: GALLERY_CATEGORY_LABEL["machine-learning"] },
  { value: "computer-vision", label: GALLERY_CATEGORY_LABEL["computer-vision"] },
  { value: "nlp", label: GALLERY_CATEGORY_LABEL.nlp },
  { value: "robotics", label: GALLERY_CATEGORY_LABEL.robotics },
];

/** Mesma ordem do HTML do Spark: categoria a categoria (as fotos são placeholders). */
export const GALLERY_ITEMS: readonly GalleryItem[] = [
  { id: "1", category: "machine-learning", aspect: "aspect-3/5", tone: "primary" },
  { id: "5", category: "machine-learning", aspect: "aspect-4/5", tone: "info" },
  { id: "6", category: "machine-learning", aspect: "aspect-2/3", tone: "secondary" },
  { id: "11", category: "machine-learning", aspect: "aspect-3/4", tone: "success" },
  { id: "2", category: "computer-vision", aspect: "aspect-4/5", tone: "warning" },
  { id: "7", category: "computer-vision", aspect: "aspect-3/5", tone: "danger" },
  { id: "12", category: "computer-vision", aspect: "aspect-1/1", tone: "primary" },
  { id: "3", category: "nlp", aspect: "aspect-2/3", tone: "secondary" },
  { id: "8", category: "nlp", aspect: "aspect-4/3", tone: "info" },
  { id: "13", category: "nlp", aspect: "aspect-3/4", tone: "success" },
  { id: "14", category: "nlp", aspect: "aspect-3/5", tone: "warning" },
  { id: "4", category: "robotics", aspect: "aspect-4/5", tone: "danger" },
  { id: "9", category: "robotics", aspect: "aspect-2/3", tone: "primary" },
  { id: "10", category: "robotics", aspect: "aspect-1/1", tone: "secondary" },
];
