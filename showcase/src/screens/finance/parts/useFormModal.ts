import { useCallback, useState } from "react";

/** Estado aberto/fechado de um modal de cadastro. */
export function useFormModal() {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  return { open, show, hide };
}
