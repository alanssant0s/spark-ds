import type { TreeIconKind, TreeTone } from "@/data/plugins/treeView";

export const TREE_ICON_NAME: Record<TreeIconKind, string> = {
  folder: "tabler:folder-filled",
  "folder-open": "tabler:folder-open",
  file: "tabler:file-text",
  database: "tabler:database",
  arrow: "tabler:arrow-narrow-right",
  ban: "tabler:ban",
  star: "tabler:star",
  user: "tabler:user",
  link: "tabler:link",
  article: "tabler:article",
};

export const TREE_TONE_CLASS: Record<TreeTone, string> = {
  primary: "text-ds-primary",
  secondary: "text-ds-secondary",
  success: "text-ds-success",
  info: "text-ds-info",
  warning: "text-ds-warning",
  danger: "text-ds-danger",
  muted: "text-ds-ink-muted-80",
};

export const TREE_INDENT_REM = 1.25;
