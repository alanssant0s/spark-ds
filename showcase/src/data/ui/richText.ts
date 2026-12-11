/** Texto com trechos de código ou negrito, sem JSX nos dados. */
export type RichTextPart = string | { code: string } | { bold: string };

export type RichText = string | readonly RichTextPart[];
