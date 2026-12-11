import { Button, Card, TextField } from "@ds";
import { Icon } from "@/components/Icon";

const searchIcon = <Icon name="tabler:search" className="size-4" />;

function Heading({ children }: { children: string }) {
  return <h5 className="mb-2 font-ds-text text-ds-caption font-semibold text-ds-ink">{children}</h5>;
}

/** "Search": variações de tamanho e de estilo do campo de busca. */
export function SearchCard() {
  return (
    <Card title="Search">
      <Heading>Sizes</Heading>
      <div className="space-y-5">
        <TextField size="sm" aria-label="Small search" placeholder="Search here..." leading={searchIcon} />
        <TextField aria-label="Default search" placeholder="Search something here..." leading={searchIcon} />
        <TextField aria-label="Large search" placeholder="Search here..." leading={searchIcon} />
      </div>
      <div className="mt-5">
        <Heading>Styles</Heading>
        <div className="space-y-5">
          <TextField
            aria-label="Magic search"
            placeholder="Search something here..."
            leading={<Icon name="tabler:wand" className="size-4 text-ds-secondary" />}
          />
          <div className="flex">
            <TextField aria-label="Search with button" placeholder="Search here..." leading={searchIcon} className="flex-1" />
            <Button className="ms-2 bg-ds-secondary hover:bg-ds-secondary">Search</Button>
          </div>
          <TextField aria-label="Plain search" placeholder="Search something here..." leading={searchIcon} />
        </div>
      </div>
    </Card>
  );
}
