import { useCallback, useEffect, useState } from "react";
import type { ScreenId } from "./types";
import { readScreenFromLocation, writeScreenToHistory } from "./routing";

export function useScreenRoute(initialFallback: ScreenId = "landing") {
  const [screen, setScreenState] = useState<ScreenId>(() => {
    if (typeof window === "undefined") return initialFallback;
    return readScreenFromLocation();
  });

  useEffect(() => {
    writeScreenToHistory(screen, "replace");
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setScreenState(readScreenFromLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setScreen = useCallback((next: ScreenId) => {
    setScreenState(next);
    writeScreenToHistory(next, "push");
  }, []);

  return [screen, setScreen] as const;
}
