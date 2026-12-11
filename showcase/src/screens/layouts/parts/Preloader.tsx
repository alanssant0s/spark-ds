import { useEffect, useState } from "react";
import { Spinner } from "@ds";

/** Tempo total em que o spinner cobre a tela antes de dar lugar ao conteúdo (`preloader_1s`). */
const PRELOADER_VISIBLE_MS = 700;
const PRELOADER_FADE_MS = 300;

type Phase = "visible" | "fading" | "done";

/** Overlay de tela cheia com spinner centralizado; some sozinho após ~1s. */
export function Preloader() {
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    const fade = window.setTimeout(() => setPhase("fading"), PRELOADER_VISIBLE_MS);
    const done = window.setTimeout(() => setPhase("done"), PRELOADER_VISIBLE_MS + PRELOADER_FADE_MS);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(done);
    };
  }, []);

  if (phase === "done") return null;
  return (
    <div
      aria-hidden={phase === "fading"}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-ds-canvas transition-opacity duration-300 ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
    >
      <Spinner size="md" label="Loading" className="border-ds-primary/25 border-t-ds-primary" />
    </div>
  );
}
