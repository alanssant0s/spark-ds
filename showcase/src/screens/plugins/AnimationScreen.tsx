import { useRef } from "react";
import { Accordion, Alert, Card, type AccordionItem } from "@ds";
import { ANIMATION_GROUPS, DEFAULT_DURATION_MS, type AnimationSpec } from "@/data/plugins/animation";
import { AnimationStage } from "./parts/AnimationStage";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function AnimationScreen() {
  const stageRef = useRef<HTMLDivElement>(null);

  const play = (animation: AnimationSpec) => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    stage.getAnimations().forEach((running) => running.cancel());
    stage.animate(animation.keyframes, {
      duration: animation.durationMs ?? DEFAULT_DURATION_MS,
      easing: animation.easing ?? "ease",
    });
  };

  const items: AccordionItem[] = ANIMATION_GROUPS.map((group) => ({
    id: group.id,
    title: group.title,
    content: (
      <div className="flex flex-wrap gap-2.5">
        {group.animations.map((animation) => (
          <button
            key={animation.name}
            type="button"
            onClick={() => play(animation)}
            className="inline-flex h-9 cursor-pointer items-center rounded-ds-sm bg-ds-surface-pearl px-4 font-ds-text text-ds-body text-ds-ink transition-colors hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
          >
            {animation.name}
          </button>
        ))}
      </div>
    ),
  }));

  return (
    <Card title="Animate.css">
      <p className="mb-4 text-ds-ink-muted-48">
        A cross-browser library of CSS animations. Animate.css is a bunch of cool, fun, and cross-browser animations for
        you to use in your projects. Great for emphasis, home pages, sliders, and general just-add-water-awesomeness.
      </p>
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
        <div>
          <Card className="sticky top-20 overflow-hidden" bodyClassName="p-5">
            <AnimationStage ref={stageRef} />
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Alert tone="info" className="mb-4">
            Click any of the buttons below to see the animation effect applied to the box on the left.
          </Alert>
          <Accordion items={items} defaultOpenIds={["attention"]} />
        </div>
      </div>
    </Card>
  );
}
