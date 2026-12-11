import type { FileKind } from "@/data/work/types";

/** Ícone Iconify por tipo de arquivo. */
export const FILE_ICON: Record<FileKind, string> = {
  document: "tabler:file-text",
  audio: "tabler:music",
  archive: "tabler:file-zip",
  image: "tabler:photo",
  video: "tabler:video",
  code: "tabler:code",
};
