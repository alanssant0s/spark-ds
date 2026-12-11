export const DROPZONE_INTRO =
  "DropzoneJS is an open source library that provides drag’n’drop file uploads with image previews.";

export const DROPZONE_COPY = {
  title: "Drop files here or click to upload.",
  hint: "You can drag images here, or browse files via the button below.",
  browse: "Browse Images",
} as const;

export const FILEPOND_INTRO =
  "A JavaScript library that can upload anything you throw at it, optimizes images for faster uploads, and offers a great, accessible, silky smooth user experience.";

export const FILEPOND_PROMPT = { before: "Drag & Drop your files or", action: "Browse" } as const;

export type FilepondExampleSpec = { id: "basic" | "two" | "three"; title: string; columns: 1 | 2 | 3 };

export const FILEPOND_EXAMPLES: readonly FilepondExampleSpec[] = [
  { id: "basic", title: "Basic Example", columns: 1 },
  { id: "two", title: "Two Grid Example", columns: 2 },
  { id: "three", title: "Three Grid Example", columns: 3 },
];

export const PROFILE_PICTURE_COPY = {
  title: "Profile Picture",
  description: "FilePond is a JavaScript library with profile picture-shaped file upload variation.",
} as const;

export type ProfileShape = "circle" | "square";
export const PROFILE_SHAPES: readonly ProfileShape[] = ["circle", "square"];

export const BYTES_PER_UNIT = 1024;
export const SIZE_UNITS: readonly string[] = ["B", "KB", "MB", "GB"];
