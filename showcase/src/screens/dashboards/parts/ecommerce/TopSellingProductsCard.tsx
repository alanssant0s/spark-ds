import { Badge, Card, Pagination, type BadgeTone } from "@ds";
import {
  TOP_PRODUCTS,
  TOP_PRODUCTS_PAGE_SIZE,
  type ProductRow,
  type StockStatus,
} from "@/data/dashboards/ecommerce";
import { useClientPagination } from "@/lib/useClientPagination";
import { ExportImportActions } from "../ExportImportActions";

const STOCK_TONE: Record<StockStatus, BadgeTone> = {
  "In Stock": "success",
  "Low Stock": "warning",
  "Out of Stock": "danger",
};

/** Largura da coluna da miniatura (60px no Spark). */
const THUMB_COLUMN_WIDTH = 64;

/** Título (Google Sans 500) + legenda cinza de uma célula do produto. */
function ProductCell({ title, caption }: { title: string | number; caption: string }) {
  return (
    <td className="px-2.5 py-3">
      <h5 className="font-ds-secondary text-sm font-medium text-ds-ink">{title}</h5>
      <span className="text-xs text-ds-ink-muted-48">{caption}</span>
    </td>
  );
}

function ProductItem({ product }: { product: ProductRow }) {
  return (
    <tr className="border-b border-ds-hairline transition-colors last:border-b-0 hover:bg-ds-canvas-parchment/60">
      <td className="px-2.5 py-3 ps-5" style={{ width: THUMB_COLUMN_WIDTH }}>
        <img src={`${import.meta.env.BASE_URL}${product.image}`} alt="" className="h-9 max-w-fit" />
      </td>
      <ProductCell title={product.name} caption={`By: ${product.brand}`} />
      <ProductCell title={product.price} caption="Price" />
      <ProductCell title={product.quantity} caption="Quantity" />
      <ProductCell title={product.amount} caption="Amount" />
      <td className="py-3 ps-2.5 pe-4.5">
        <Badge tone={STOCK_TONE[product.status]} className="rounded-full px-2.5! text-xs! whitespace-nowrap">
          {product.status}
        </Badge>
      </td>
    </tr>
  );
}

/** Lista paginada de produtos, sem cabeçalho de colunas (como no Spark). */
export function TopSellingProductsCard() {
  const pagination = useClientPagination(TOP_PRODUCTS, TOP_PRODUCTS_PAGE_SIZE);
  return (
    <Card
      className="h-full"
      title="Top Selling Products"
      actions={<ExportImportActions />}
      flush
      footer={
        <Pagination
          variant="pager"
          page={pagination.page}
          totalPages={pagination.totalPages}
          summary={pagination.summary.replace("records", "products")}
          onPageChange={pagination.setPage}
        />
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse whitespace-nowrap text-left">
          <tbody>
            {pagination.pageRows.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
