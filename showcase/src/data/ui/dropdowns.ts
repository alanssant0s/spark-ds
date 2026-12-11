import type { RichText } from "./richText";
import type { ButtonAppearance } from "./buttons";
import type { MenuAutoClose, MenuEntry, MenuPlacement } from "./menu";
import type { ButtonTone } from "./tones";

export type DropdownIconName =
  | "tabler:chevron-down"
  | "tabler:chevron-up"
  | "tabler:chevron-left"
  | "tabler:chevron-right"
  | "tabler:edit";

/** Lado do botão-seta em um dropdown dividido (`split`). */
export type SplitSide = "start" | "end";

export type DropdownSize = "sm" | "md" | "xl";

/** Um botão que abre um menu: rótulo, estilo, posição e itens. */
export type DropdownSpec = {
  label: string;
  tone: ButtonTone;
  appearance?: ButtonAppearance;
  /** Botão `light` com `text-dark` (padrão do dropdown: texto cinza `text-default-700`). */
  darkLightText?: boolean;
  size?: DropdownSize;
  entries: readonly MenuEntry[];
  placement?: MenuPlacement;
  openOn?: "click" | "hover";
  autoClose?: MenuAutoClose;
  dark?: boolean;
  /** `null` remove a seta; padrão `tabler:chevron-down`. */
  icon?: DropdownIconName | null;
  iconPosition?: "start" | "end";
  /** Divide o botão em ação + seta; indica de que lado fica a seta. */
  split?: SplitSide;
};

export type DropdownCardSpec = {
  title: string;
  description: RichText;
  examples: readonly DropdownSpec[];
};

const item = (label: string): MenuEntry => ({ kind: "item", label });
const items = (...labels: readonly string[]): readonly MenuEntry[] => labels.map(item);
const DIVIDER: MenuEntry = { kind: "divider" };

/** Menu padrão do Bootstrap usado em vários exemplos. */
const ACTIONS: readonly MenuEntry[] = [
  ...items("Action", "Another action", "Something else here"),
  DIVIDER,
  item("Separated link"),
];

const PROFILE_MENU = items("Profile Settings", "Notifications", "Logout");
const MENU_ITEMS = items("Menu item", "Menu item", "Menu item");
const CENTERED_ITEMS = items("Action", "Action two", "Action three");

export const DROPDOWN_CARDS_BEFORE_CONTENT: readonly DropdownCardSpec[] = [
  {
    title: "Single Button Dropdowns",
    description:
      "You can turn any button or link into a dropdown toggle with minimal markup changes, using the appropriate toggle class and menu structure.",
    examples: [
      { label: "Choose Option", tone: "light", darkLightText: true, entries: PROFILE_MENU },
      { label: "Quick Actions", tone: "primary", entries: items("Create New", "Upload File", "View Reports") },
      { label: "Hover Me", tone: "light", darkLightText: true, openOn: "hover", entries: PROFILE_MENU },
    ],
  },
  {
    title: "Menu Alignment",
    description: ["Use the ", { code: "[--placement:bottom-right]" }, " class to position the dropdown menu on the right side of the element."],
    examples: [
      {
        label: "Right-aligned menu",
        tone: "light",
        darkLightText: true,
        placement: "bottom-end",
        entries: items("Action", "Another action", "Something else here"),
      },
    ],
  },
  {
    title: "Custom Dropdown Arrow",
    description:
      "Dropdown buttons can be customized to include or exclude icons, allowing you to create clean text-only toggles or visually enhanced ones with custom icons.",
    examples: [
      { label: "Without Arrow", tone: "primary", icon: null, entries: items("Download Report", "View Analytics", "Export Data") },
      {
        label: "Custom Icon",
        tone: "primary",
        appearance: "outline",
        icon: "tabler:edit",
        entries: items("Edit Profile", "Account Settings", "Sign Out"),
      },
    ],
  },
  {
    title: "Split Button Dropdowns",
    description:
      "Create split button dropdowns by pairing a regular button with a separate toggle. This layout provides quick actions on the main button and additional options in the dropdown.",
    examples: [
      { label: "Primary", tone: "primary", split: "end", entries: ACTIONS },
      { label: "Secondary", tone: "light", split: "end", entries: ACTIONS },
      { label: "Success", tone: "success", appearance: "soft", split: "end", entries: ACTIONS },
      { label: "Info", tone: "info", split: "end", entries: ACTIONS },
    ],
  },
  {
    title: "Variant",
    description:
      "Dropdown menus can be used with any button variant, allowing you to match different colors or styles such as primary, secondary, or success buttons.",
    examples: [
      { label: "Primary", tone: "primary", entries: items("Create New", "Save Changes", "Publish Now", "View Drafts") },
      { label: "Secondary", tone: "light", entries: items("Settings", "Preferences", "Account Info", "Logout") },
      {
        label: "Success",
        tone: "success",
        entries: items("Mark as Complete", "Download Report", "Submit Review", "Archive Task"),
      },
    ],
  },
  {
    title: "Sizing",
    description:
      "Dropdown menus can be paired with buttons of any size, including large, small, or split button variations for flexible design options.",
    examples: [
      { label: "Large Button", tone: "light", size: "xl", entries: ACTIONS },
      { label: "Large button", tone: "light", size: "xl", entries: ACTIONS },
      { label: "Small Button", tone: "light", size: "sm", entries: ACTIONS },
      { label: "Small Button", tone: "light", size: "sm", split: "end", entries: ACTIONS },
    ],
  },
  {
    title: "Dropup Variation",
    description: [
      "Use the ",
      { code: "[--placement:top]" },
      " or ",
      { code: "[--placement:top-left]" },
      " class on the parent element to display the dropdown menu above the toggle button.",
    ],
    examples: [
      { label: "Dropup", tone: "light", icon: "tabler:chevron-up", placement: "top-start", entries: ACTIONS },
      {
        label: "Split Dropup",
        tone: "light",
        split: "end",
        placement: "top-start",
        entries: items("New Task", "Assign User", "Set Deadline", "Project Settings"),
      },
    ],
  },
  {
    title: "Dropstart Variation",
    description: ["Use the ", { code: "[--placement:left-start]" }, " class on the parent element to position the dropdown menu on the left side of the toggle button."],
    examples: [
      {
        label: "Dropstart",
        tone: "secondary",
        icon: "tabler:chevron-left",
        iconPosition: "start",
        placement: "left-start",
        entries: ACTIONS,
      },
      {
        label: "Split dropstart",
        tone: "secondary",
        icon: "tabler:chevron-left",
        split: "start",
        placement: "left-start",
        entries: ACTIONS,
      },
    ],
  },
  {
    title: "Dropend Variation",
    description: ["Use the ", { code: "[--placement:right-end]" }, " class on the parent element to display the dropdown menu on the right side of the toggle button."],
    examples: [
      {
        label: "Dropend",
        tone: "primary",
        icon: "tabler:chevron-right",
        placement: "right-end",
        entries: items("View Profile", "Message User", "Report Issue", "Block User"),
      },
      {
        label: "Split dropstart",
        tone: "primary",
        icon: "tabler:chevron-right",
        split: "end",
        placement: "right-end",
        entries: ACTIONS,
      },
    ],
  },
  {
    title: "Active Item",
    description: ["Use the ", { code: ".active" }, " class on a dropdown item to highlight it as the currently selected or active option."],
    examples: [
      {
        label: "Active Item",
        tone: "secondary",
        placement: "bottom-end",
        entries: [item("Regular link"), { kind: "item", label: "Active link", active: true }, item("Another link")],
      },
    ],
  },
  {
    title: "Disabled Item",
    description: ["Use the ", { code: ".disabled" }, " class on dropdown items to indicate unavailable or inactive options within the menu."],
    examples: [
      {
        label: "Disabled",
        tone: "primary",
        entries: [item("Regular link"), { kind: "item", label: "Disabled link", disabled: true }, item("Another link")],
      },
    ],
  },
  {
    title: "Headers",
    description: "Add a header inside the dropdown menu to group or label related menu items clearly.",
    examples: [
      {
        label: "Header",
        tone: "secondary",
        entries: [{ kind: "header", label: "Dropdown header" }, ...items("Action", "Another Action")],
      },
    ],
  },
  {
    title: "Dark Dropdowns",
    description: [
      "Apply a dark theme to your dropdown menu by adding ",
      { code: 'data-theme="dark"' },
      " to the menu element. This helps match dark navbars or layouts without changing individual items.",
    ],
    examples: [
      {
        label: "Dark Dropdown",
        tone: "dark",
        dark: true,
        entries: items("Dashboard", "My Orders", "Billing Settings", "Logout"),
      },
    ],
  },
  {
    title: "Centered Dropdowns",
    description: [
      "Use the ",
      { code: "[--placement:bottom]" },
      " or ",
      { code: "[--placement:top]" },
      " class to position the dropdown menu centered below or above the toggle button.",
    ],
    examples: [
      { label: "Centered dropdown", tone: "secondary", placement: "bottom", entries: CENTERED_ITEMS },
      { label: "Centered dropdowup", tone: "secondary", icon: "tabler:chevron-up", placement: "top", entries: CENTERED_ITEMS },
    ],
  },
  {
    title: "Auto Close Behavior",
    description: [
      "By default, the dropdown menu is closed when clicking inside or outside the dropdown menu. You can use the ",
      { code: "autoClose" },
      " option to change this behavior of the dropdown.",
    ],
    examples: [
      { label: "Default dropdown", tone: "secondary", autoClose: "default", entries: MENU_ITEMS },
      { label: "Clickable inside", tone: "secondary", autoClose: "outside", entries: MENU_ITEMS },
      { label: "Clickable outside", tone: "secondary", autoClose: "inside", entries: MENU_ITEMS },
      { label: "Manual close", tone: "secondary", autoClose: "manual", entries: MENU_ITEMS },
    ],
  },
];

export const TEXT_DROPDOWN_DESCRIPTION: RichText =
  "Place any freeform text within a dropdown menu with text and use spacing utilities. Note that you’ll likely need additional sizing styles to constrain the menu width.";
export const TEXT_DROPDOWN_PARAGRAPHS: readonly string[] = [
  "Some example text that's free-flowing within the dropdown menu.",
  "And this is more example text.",
];

export const FORM_DROPDOWN_DESCRIPTION: RichText =
  "Put a form within a dropdown menu, or make it into a dropdown menu, and use margin or padding utilities to give it the negative space you require.";
