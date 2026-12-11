import { forwardRef } from "react";
import { Icon } from "@/components/Icon";

/** Caixa de exemplo que recebe as animações (no original: foto de blog + legenda). */
export const AnimationStage = forwardRef<HTMLDivElement>(function AnimationStage(_props, ref) {
  return (
    <div ref={ref}>
      <div
        role="img"
        aria-label="Example image"
        className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-ds-md bg-gradient-to-br from-ds-primary to-ds-secondary text-ds-on-primary"
      >
        <Icon name="tabler:photo" className="text-6xl opacity-80" />
        <span className="absolute -bottom-6 -end-6 size-24 rounded-ds-full bg-ds-on-primary/15" aria-hidden />
        <span className="absolute -top-4 -start-4 size-16 rounded-ds-full bg-ds-on-primary/10" aria-hidden />
      </div>
      <p className="mt-5 text-center text-ds-ink-muted-48">Example box for animation effect.</p>
    </div>
  );
});
