import { useState } from "react";
import { Alert, Card } from "@ds";
import {
  AJAX_TREE,
  BASIC_TREE,
  CHECKABLE_TREE,
  CONTEXT_MENU_TREE,
  CUSTOM_ICON_TREE,
  DRAG_DROP_TREE,
} from "@/data/plugins/treeView";
import { TreeView } from "./parts/TreeView";

export default function TreeViewScreen() {
  const [noteOpen, setNoteOpen] = useState(true);
  return (
    <>
      {noteOpen ? (
        <Alert tone="warning" className="mb-4" onClose={() => setNoteOpen(false)}>
          <strong>Note:</strong> This is a jQuery-based plugin, so you need to include jQuery for it to work.
        </Alert>
      ) : null}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Card title="Basic Treeview">
            <TreeView label="Basic Treeview" nodes={BASIC_TREE} />
          </Card>
          <Card title="Custom Icons & Clickable Nodes">
            <TreeView label="Custom Icons & Clickable Nodes" nodes={CUSTOM_ICON_TREE} />
          </Card>
          <Card title="Checkable Tree">
            <TreeView label="Checkable Tree" nodes={CHECKABLE_TREE} features={{ checkbox: true, wholeRow: true }} />
          </Card>
        </div>
        <div className="flex flex-col gap-5">
          <Card
            title="Context Menu"
            description="Right-click on any tree item to access options like create, rename, edit, copy, cut, and more."
          >
            <TreeView label="Context Menu" nodes={CONTEXT_MENU_TREE} features={{ contextMenu: true }} />
          </Card>
          <Card title="Drag & Drop">
            <TreeView label="Drag & Drop" nodes={DRAG_DROP_TREE} features={{ dragDrop: true }} />
          </Card>
          <Card title="Ajax Data">
            <TreeView label="Ajax Data" nodes={AJAX_TREE} features={{ dragDrop: true }} defaultIcon="folder" />
          </Card>
        </div>
      </div>
    </>
  );
}
