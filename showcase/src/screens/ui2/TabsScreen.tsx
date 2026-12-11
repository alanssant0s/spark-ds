import { TAB_GROUPS } from "@/data/ui2/tabs";
import { CardGrid } from "./parts/CardGrid";
import { CardWithTabs } from "./parts/CardWithTabs";
import { TabGroup } from "./parts/TabGroup";
import { UiCard } from "./parts/UiCard";

export default function TabsScreen() {
  return (
    <CardGrid columns={2}>
      {TAB_GROUPS.map(({ title, description, ...group }) => (
        <UiCard key={title} title={title} description={description}>
          <TabGroup {...group} />
        </UiCard>
      ))}
      <CardWithTabs />
    </CardGrid>
  );
}
