export type BreadcrumbCrumb = {
  label: string;
  /** Ícone Iconify antes do rótulo. */
  icon?: string;
};

export type BreadcrumbVariant = "plain" | "tinted";

export type BreadcrumbExample = {
  crumbs: readonly BreadcrumbCrumb[];
  /** Classes do ícone do primeiro item (tamanho e margem variam no Paces). */
  iconClassName?: string;
};

export type BreadcrumbCard = {
  title: string;
  variant: BreadcrumbVariant;
  examples: readonly BreadcrumbExample[];
};

export const BREADCRUMB_CARDS: readonly BreadcrumbCard[] = [
  {
    title: "Basic",
    variant: "plain",
    examples: [
      { crumbs: [{ label: "Home" }] },
      { crumbs: [{ label: "Home" }, { label: "Library" }] },
      { crumbs: [{ label: "Home" }, { label: "Library" }, { label: "Data" }] },
    ],
  },
  {
    title: "With Icons",
    variant: "tinted",
    examples: [
      { crumbs: [{ label: "Home", icon: "tabler:smart-home" }], iconClassName: "me-2 text-sm" },
      { crumbs: [{ label: "Home", icon: "tabler:smart-home" }, { label: "Library" }], iconClassName: "me-1.25" },
      {
        crumbs: [{ label: "Home", icon: "tabler:smart-home" }, { label: "Library" }, { label: "Data" }],
        iconClassName: "me-1 text-sm",
      },
    ],
  },
];
