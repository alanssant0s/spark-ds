import { Button } from "@ds";
import { Icon } from "@/components/Icon";

/** Par "Export / Import" do cabeçalho de vários cartões. */
export function ExportImportActions() {
  return (
    <>
      <Button variant="pearl" size="sm">
        <Icon name="tabler:cloud-upload" /> Export
      </Button>
      <Button variant="icon" size="sm" className="w-auto px-3 font-medium">
        <Icon name="tabler:download" /> Import
      </Button>
    </>
  );
}
