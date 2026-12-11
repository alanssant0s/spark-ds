/** Rotas do módulo, para os links internos entre listagem, detalhe e formulário. */
export const ECOMMERCE_ROUTES = {
  products: "apps-ecommerce-products",
  productsGrid: "apps-ecommerce-products-grid",
  productDetails: "apps-ecommerce-product-details",
  productAdd: "apps-ecommerce-product-add",
  orders: "apps-ecommerce-orders",
  orderDetails: "apps-ecommerce-order-details",
  orderAdd: "apps-ecommerce-order-add",
  cart: "apps-ecommerce-cart",
  checkout: "apps-ecommerce-checkout",
  sellerDetails: "apps-ecommerce-seller-details",
} as const;

/** Navega pelo hash do showcase (`#slug`). */
export function goTo(slug: string): void {
  window.location.hash = slug;
}
