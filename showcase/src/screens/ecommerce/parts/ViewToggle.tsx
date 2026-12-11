import { Icon } from "@/components/Icon";
import { ECOMMERCE_ROUTES } from "../lib/navigate";
import { ToneButton } from "./ToneButton";

export type ProductViewMode = "list" | "grid";

const MODES: { mode: ProductViewMode; icon: string; label: string; slug: string }[] = [
  { mode: "grid", icon: "tabler:apps", label: "Grid view", slug: ECOMMERCE_ROUTES.productsGrid },
  { mode: "list", icon: "tabler:list-check", label: "List view", slug: ECOMMERCE_ROUTES.products },
];

/** Par de botões que alterna entre a lista e o grid de produtos, mais o "Add Product". */
export function ProductViewToggle({ active }: { active: ProductViewMode }) {
  return (
    <div className="flex items-center gap-2.5">
      <nav aria-label="View mode" className="flex items-center gap-1.25">
      {MODES.map((item) => (
        <ToneButton
          key={item.mode}
          tone={item.mode === active ? "primary" : "light"}
          aria-label={item.label}
          aria-pressed={item.mode === active}
          className="size-9.25 px-0!"
          onClick={() => {
            window.location.hash = item.slug;
          }}
        >
          <Icon name={item.icon} className="size-4" />
        </ToneButton>
      ))}
      </nav>
      <ToneButton tone="danger" icon="tabler:plus" onClick={() => (window.location.hash = ECOMMERCE_ROUTES.productAdd)}>
        Add Product
      </ToneButton>
    </div>
  );
}
