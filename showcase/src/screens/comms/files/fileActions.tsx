import type { DropdownItem } from "@ds";

const noop = () => undefined;

/** Ações do menu de arquivo/pasta; apenas "Delete" tem efeito na demo. */
export function buildFileMenu(onDelete: () => void): DropdownItem[] {
  return [
    { id: "share", label: "Share", onSelect: noop },
    { id: "link", label: "Get Sharable Link", onSelect: noop },
    { id: "download", label: "Download", onSelect: noop },
    { id: "pin", label: "Pin", onSelect: noop },
    { id: "edit", label: "Edit", onSelect: noop },
    { id: "delete", label: "Delete", onSelect: onDelete, danger: true, dividerBefore: true },
  ];
}
