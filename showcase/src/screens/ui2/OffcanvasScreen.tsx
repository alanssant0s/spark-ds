import { useCallback, useState } from "react";
import { Drawer } from "@ds";
import {
  BACKDROP_EXAMPLES,
  DARK_EXAMPLE,
  PLACEMENT_EXAMPLES,
  type OffcanvasExample,
} from "@/data/ui2/offcanvas";
import { CardGrid } from "./parts/CardGrid";
import { Code } from "./parts/Code";
import { Offcanvas } from "./parts/Offcanvas";
import { OffcanvasSample } from "./parts/OffcanvasSample";
import { ToneButton } from "./parts/ToneButton";
import { UiCard } from "./parts/UiCard";

const DEFAULT_EXAMPLE: OffcanvasExample = {
  id: "default",
  button: "Open (Left) Offcanvas",
  title: "Offcanvas",
  side: "left",
};

const ALL_EXAMPLES: readonly OffcanvasExample[] = [
  DEFAULT_EXAMPLE,
  ...BACKDROP_EXAMPLES,
  ...PLACEMENT_EXAMPLES,
  DARK_EXAMPLE,
];

/** O `Drawer` do DS cobre esquerda/direita com fundo e trava o scroll; o resto usa `Offcanvas`. */
function usesDsDrawer(example: OffcanvasExample): boolean {
  const horizontal = example.side === "left" || example.side === "right";
  return horizontal && example.backdrop !== false && !example.bodyScroll && !example.dark;
}

function ExampleButtons({
  examples,
  onOpen,
}: {
  examples: readonly OffcanvasExample[];
  onOpen: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {examples.map((example) => (
        <ToneButton key={example.id} aria-haspopup="dialog" onClick={() => onOpen(example.id)}>
          {example.button}
        </ToneButton>
      ))}
    </div>
  );
}

export default function OffcanvasScreen() {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => setOpenId(null), []);

  return (
    <CardGrid columns={2}>
      <UiCard
        title="Offcanvas"
        description="The Offcanvas (Drawer) component provides a hidden sidebar for menus, carts, and more - enhancing UI and saving space."
      >
        <ExampleButtons examples={[DEFAULT_EXAMPLE]} onOpen={setOpenId} />
      </UiCard>

      <UiCard
        title="Offcanvas Backdrop"
        description={
          <>
            Scrolling the <Code>&lt;body&gt;</Code> element is disabled when an offcanvas and its backdrop are visible.
            Use the <Code>[--body-scroll:true]</Code> attribute to toggle <Code>&lt;body&gt;</Code> scrolling and{" "}
            <Code>[--overlay-backdrop:false]</Code> to toggle the backdrop.
          </>
        }
      >
        <ExampleButtons examples={BACKDROP_EXAMPLES} onOpen={setOpenId} />
      </UiCard>

      <UiCard title="Offcanvas Placement" description="Try the top, right, and bottom examples out below.">
        <ExampleButtons examples={PLACEMENT_EXAMPLES} onOpen={setOpenId} />
      </UiCard>

      <UiCard
        title="Dark Offcanvas"
        description={
          <>
            Customize the look of offcanvases using utility classes to suit different themes, such as dark navbars. Add{" "}
            <Code>.dark</Code> or <Code>data-theme=&quot;dark&quot;</Code> in offcanvas components for dark styling.
          </>
        }
      >
        <ExampleButtons examples={[DARK_EXAMPLE]} onOpen={setOpenId} />
      </UiCard>

      {ALL_EXAMPLES.map((example) => {
        const open = openId === example.id;
        const sample = <OffcanvasSample singleList={example.singleList} />;
        return usesDsDrawer(example) ? (
          <Drawer
            key={example.id}
            open={open}
            onClose={close}
            side={example.side === "right" ? "right" : "left"}
            title={example.title}
          >
            {sample}
          </Drawer>
        ) : (
          <Offcanvas
            key={example.id}
            open={open}
            onClose={close}
            title={example.title}
            side={example.side}
            backdrop={example.backdrop}
            bodyScroll={example.bodyScroll}
            dark={example.dark}
          >
            {sample}
          </Offcanvas>
        );
      })}
    </CardGrid>
  );
}
