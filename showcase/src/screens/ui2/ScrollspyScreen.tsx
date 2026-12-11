import { LIST_NAV, LIST_SECTIONS, NESTED_NAV, NESTED_SECTIONS } from "@/data/ui2/scrollspy";
import { CardGrid } from "./parts/CardGrid";
import { NavbarSpy } from "./parts/NavbarSpy";
import { SideSpy } from "./parts/SideSpy";
import { UiCard } from "./parts/UiCard";

export default function ScrollspyScreen() {
  return (
    <CardGrid columns={1}>
      <UiCard title="Example in Navbar">
        <NavbarSpy />
      </UiCard>

      <UiCard title="Example with Nested Nav">
        <SideSpy variant="tree" nav={NESTED_NAV} sections={NESTED_SECTIONS} maxHeight="max-h-75" />
      </UiCard>

      <UiCard title="Example with Nested Nav">
        <SideSpy variant="list" nav={LIST_NAV} sections={LIST_SECTIONS} maxHeight="max-h-50" />
      </UiCard>
    </CardGrid>
  );
}
