import { useEffect, useRef, type RefObject } from "react";

/** Calls `onOutside` on mousedown outside all provided refs. */
export function useClickOutside(
  enabled: boolean,
  onOutside: () => void,
  ...refs: Array<RefObject<HTMLElement | null>>
) {
  const callbackRef = useRef(onOutside);
  callbackRef.current = onOutside;

  useEffect(() => {
    if (!enabled) return;
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      const inside = refs.some((ref) => ref.current?.contains(target));
      if (!inside) callbackRef.current();
    };
    window.addEventListener("mousedown", onPointer);
    return () => window.removeEventListener("mousedown", onPointer);
    // refs are expected to be stable RefObjects
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
}
