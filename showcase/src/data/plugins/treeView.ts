export type TreeIconKind =
  | "folder"
  | "folder-open"
  | "file"
  | "database"
  | "arrow"
  | "ban"
  | "star"
  | "user"
  | "link"
  | "article";

export type TreeTone = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "muted";

export type TreeNodeData = {
  id: string;
  label: string;
  icon?: TreeIconKind;
  tone?: TreeTone;
  selected?: boolean;
  opened?: boolean;
  disabled?: boolean;
  /** Abre em nova aba ao selecionar (nós do tipo `link`). */
  href?: string;
  /** Trecho do rótulo destacado (itálico, cor de perigo). */
  highlight?: string;
  children?: TreeNodeData[];
};

/** Descrição curta de um nó; o `id` é derivado do caminho por `buildTree`. */
export type TreeSpec = Omit<TreeNodeData, "id" | "children"> & { children?: TreeSpec[] };

export function buildTree(prefix: string, specs: TreeSpec[]): TreeNodeData[] {
  return specs.map((spec, index) => {
    const id = `${prefix}-${index}`;
    const { children, ...rest } = spec;
    return { ...rest, id, children: children ? buildTree(id, children) : undefined };
  });
}

const leaf = (label: string, extra: Partial<TreeSpec> = {}): TreeSpec => ({ label, ...extra });

export const BASIC_TREE = buildTree("basic", [
  {
    label: "Dashboard",
    opened: true,
    children: [
      leaf("Overview", { selected: true }),
      leaf("Analytics"),
      {
        label: "Reports",
        opened: true,
        children: [leaf("Archived Report", { disabled: true }), leaf("Current Report", { icon: "file", tone: "muted" })],
      },
      leaf("Settings"),
    ],
  },
  { label: "Users", children: [leaf("New Users"), leaf("Active Users"), leaf("Banned Users"), { label: "Teams", opened: true, children: [leaf("Admin Team"), leaf("Marketing Team")] }] },
  { label: "Files", children: ["Documents", "Images", "Audio", "Videos", "Archives"].map((label) => leaf(label)) },
  { label: "Settings", children: ["System Settings", "Security", "Languages"].map((label) => leaf(label)) },
  leaf("External Resource", { icon: "link", tone: "muted", href: "https://www.example.com" }),
]);

export const CUSTOM_ICON_TREE = buildTree("custom", [
  {
    label: "Main Category",
    opened: true,
    children: [
      leaf("Favorite Item", { selected: true, icon: "star", tone: "primary" }),
      leaf("Documentation Files", { icon: "file", tone: "success" }),
      {
        label: "Project Resources",
        icon: "folder-open",
        tone: "warning",
        opened: true,
        children: [
          leaf("Restricted Access", { disabled: true, icon: "ban", tone: "muted" }),
          leaf("Final Report.pdf", { icon: "file", tone: "muted" }),
        ],
      },
      leaf("Team Member Info", { icon: "user", tone: "danger" }),
    ],
  },
  leaf("Buy MyAdmin - Click here", { icon: "link", tone: "info", href: "#!", highlight: "MyAdmin" }),
]);

export const CHECKABLE_TREE = buildTree("checkable", [
  {
    label: "Sample Nodes with Checkboxes",
    opened: true,
    children: [
      leaf("Item initially selected", { selected: true }),
      leaf("Custom feedback icon", { icon: "database", tone: "danger" }),
      {
        label: "Folder opened by default",
        icon: "folder-open",
        tone: "warning",
        opened: true,
        children: [leaf("Subfolder item"), leaf("Another subfolder item")],
      },
      leaf("Document with a warning icon", { icon: "file", tone: "warning" }),
      leaf("Node with disabled state", { icon: "file", tone: "muted", disabled: true }),
      leaf("New added item", { icon: "file", tone: "muted" }),
      leaf("Icon with a download symbol", { icon: "file", tone: "muted" }),
    ],
  },
  {
    label: "Additional Category",
    children: ["Category item 1", "Category item 2", "Category item 3"].map((label) =>
      leaf(label, { icon: "file", tone: "muted" }),
    ),
  },
  leaf("And wholerow selection"),
]);

export const CONTEXT_MENU_TREE = buildTree("context", [
  {
    label: "Parent Node",
    opened: true,
    children: [
      leaf("Initially selected", { selected: true }),
      leaf("Custom Icon", { icon: "database", tone: "danger" }),
      {
        label: "Initially open",
        icon: "folder-open",
        tone: "success",
        opened: true,
        children: [leaf("Another node", { icon: "file", tone: "warning" })],
      },
      leaf("Another Custom Icon", { icon: "file", tone: "warning" }),
      leaf("Disabled Node", { icon: "ban", tone: "muted", disabled: true }),
      {
        label: "Sub Nodes",
        tone: "danger",
        children: [
          leaf("Item 1", { icon: "file", tone: "warning" }),
          leaf("Item 2", { icon: "file", tone: "success" }),
          leaf("Item 3", { icon: "file", tone: "muted" }),
          leaf("Item 4", { icon: "file", tone: "danger" }),
          leaf("Item 5", { icon: "file", tone: "info" }),
          leaf("Item 6", { icon: "file", tone: "muted" }),
          leaf("Item 7", { icon: "file", tone: "muted" }),
        ],
      },
    ],
  },
  {
    label: "Additional Category",
    children: ["Category item 1", "Category item 2", "Category item 3"].map((label) =>
      leaf(label, { icon: "database", tone: "muted" }),
    ),
  },
  {
    label: "Miscellaneous Nodes",
    children: ["Node with plus icon", "Node with download icon", "Node with edit icon"].map((label) =>
      leaf(label, { icon: "database", tone: "muted" }),
    ),
  },
]);

const arrowLeaf = (label: string): TreeSpec => leaf(label, { icon: "arrow", tone: "muted" });

export const DRAG_DROP_TREE = buildTree("dnd", [
  {
    label: "Main Category",
    tone: "warning",
    children: [
      arrowLeaf("Dashboard"),
      { label: "Reports", icon: "database", tone: "muted", opened: true, children: [arrowLeaf("Annual Report"), arrowLeaf("Monthly Report")] },
      { label: "User Management", icon: "database", tone: "muted", children: [arrowLeaf("Add User"), arrowLeaf("User Roles"), arrowLeaf("Permissions")] },
      { label: "Settings", icon: "database", tone: "muted", children: [arrowLeaf("General"), arrowLeaf("Security"), arrowLeaf("Notifications")] },
      leaf("Disabled Node", { icon: "ban", tone: "muted", disabled: true }),
    ],
  },
  { label: "Archives", tone: "success", children: ["2024", "2023", "2022"].map(arrowLeaf) },
  { label: "Media", tone: "success", children: ["Images", "Videos", "Audio"].map(arrowLeaf) },
]);

const fileLeaf = (label: string, tone: TreeTone): TreeSpec => leaf(label, { icon: "file", tone });
const dbLeaf = (label: string): TreeSpec => leaf(label, { icon: "database", tone: "warning" });

export const AJAX_TREE = buildTree("ajax", [
  {
    label: "Projects",
    tone: "primary",
    children: [
      fileLeaf("Project Proposal", "primary"),
      fileLeaf("Requirements Doc", "primary"),
      { label: "Designs", tone: "primary", children: [dbLeaf("Wireframes"), dbLeaf("Mockups")] },
    ],
  },
  {
    label: "Reports",
    tone: "primary",
    children: [
      fileLeaf("Q1 Report", "danger"),
      fileLeaf("Q2 Report", "danger"),
      { label: "Annual Reports", tone: "primary", children: [fileLeaf("2023 Summary", "info"), fileLeaf("2024 Summary", "info")] },
    ],
  },
  {
    label: "Documents",
    tone: "primary",
    children: [
      fileLeaf("Resume", "secondary"),
      fileLeaf("Cover Letter", "secondary"),
      { label: "Certificates", tone: "primary", children: [fileLeaf("Completion Cert", "warning"), fileLeaf("Achievement Cert", "warning")] },
    ],
  },
]);
