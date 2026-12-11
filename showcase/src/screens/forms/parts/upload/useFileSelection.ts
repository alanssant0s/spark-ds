import { useEffect, useMemo, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { BYTES_PER_UNIT, SIZE_UNITS } from "@/data/forms/uploads";

/** `1536` -> `1.5 KB`. */
export function formatBytes(bytes: number): string {
  let value = bytes;
  let unit = 0;
  while (value >= BYTES_PER_UNIT && unit < SIZE_UNITS.length - 1) {
    value /= BYTES_PER_UNIT;
    unit += 1;
  }
  const rounded = unit === 0 ? String(value) : value.toFixed(1);
  return `${rounded} ${SIZE_UNITS[unit]}`;
}

export type FileSelectionOptions = {
  /** `false` substitui o arquivo anterior (foto de perfil). */
  multiple?: boolean;
  /** Prefixo MIME aceito (ex.: `image/`). */
  acceptPrefix?: string;
};

/** Lista de arquivos escolhidos por clique ou arrastar-e-soltar. */
export function useFileSelection({ multiple = true, acceptPrefix }: FileSelectionOptions = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (incoming: readonly File[]) => {
    const accepted = acceptPrefix ? incoming.filter((file) => file.type.startsWith(acceptPrefix)) : [...incoming];
    if (accepted.length === 0) return;
    setFiles((previous) => (multiple ? [...previous, ...accepted] : [accepted[0]]));
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    add(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  const dropHandlers = {
    onDragOver: (event: DragEvent) => {
      event.preventDefault();
      setDragging(true);
    },
    onDragLeave: () => setDragging(false),
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      setDragging(false);
      add(Array.from(event.dataTransfer.files));
    },
  };

  return {
    files,
    dragging,
    inputRef,
    openPicker: () => inputRef.current?.click(),
    remove: (target: File) => setFiles((previous) => previous.filter((file) => file !== target)),
    onInputChange,
    dropHandlers,
  };
}

/** URLs de pré-visualização (`blob:`) de imagens, liberadas ao trocar/desmontar. */
export function useObjectUrls(files: readonly File[]): Map<File, string> {
  const urls = useMemo(() => {
    const entries = files.filter((file) => file.type.startsWith("image/")).map((file) => [file, URL.createObjectURL(file)] as const);
    return new Map(entries);
  }, [files]);

  useEffect(() => () => urls.forEach((url) => URL.revokeObjectURL(url)), [urls]);
  return urls;
}
