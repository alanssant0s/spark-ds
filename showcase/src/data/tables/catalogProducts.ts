export type CatalogStatus = "Published" | "Pending" | "Out of Stock";

export interface CatalogProduct {
  id: string;
  name: string;
  seller: string;
  sku: string;
  category: string;
  stock: number;
  /** Preço em dólares, usado para ordenar e filtrar. */
  price: number;
  orders: number;
  /** Estrelas preenchidas (0–5). */
  stars: number;
  reviews: number;
  status: CatalogStatus;
  /** Data e hora de publicação (ISO 8601, sem fuso). */
  publishedAt: string;
}

/** Os dez produtos do original; os cinco primeiros alimentam os cartões sem paginação. */
export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  { id: "p1", name: "Ash Linen Armchair", seller: "Atelier Norte", sku: "WB-10245", category: "Furniture", stock: 56, price: 59.99, orders: 124, stars: 5, reviews: 87, status: "Published", publishedAt: "2025-04-18T12:24:00" },
  { id: "p2", name: "Navy Over-Ear Headphones", seller: "Paper Lantern", sku: "SL-89012", category: "Audio", stock: 32, price: 39.49, orders: 78, stars: 4, reviews: 54, status: "Pending", publishedAt: "2025-04-22T09:45:00" },
  { id: "p3", name: "Slate Water Bottle", seller: "Mile Marker", sku: "RS-20450", category: "Drinkware", stock: 120, price: 89, orders: 231, stars: 5, reviews: 142, status: "Published", publishedAt: "2025-04-24T15:10:00" },
  { id: "p4", name: "Articulated Desk Lamp", seller: "Quiet Form", sku: "FT-67123", category: "Lighting", stock: 78, price: 49.95, orders: 198, stars: 4, reviews: 89, status: "Published", publishedAt: "2025-04-23T10:12:00" },
  { id: "p5", name: "White Leather Sneaker", seller: "Grid & Grain", sku: "GM-72109", category: "Footwear", stock: 120, price: 29.99, orders: 243, stars: 3, reviews: 102, status: "Published", publishedAt: "2025-04-19T17:56:00" },
  { id: "p6", name: "Ice Dial Steel Watch", seller: "Casa Larga", sku: "FC-31220", category: "Watches", stock: 24, price: 199, orders: 38, stars: 5, reviews: 27, status: "Out of Stock", publishedAt: "2025-04-18T11:30:00" },
  { id: "p7", name: "Navy Flap Backpack", seller: "Little Loom", sku: "TY-00788", category: "Bags", stock: 150, price: 15.99, orders: 305, stars: 4, reviews: 120, status: "Published", publishedAt: "2025-04-17T16:21:00" },
  { id: "p8", name: 'Matte Mirrorless Camera', seller: "Frame House", sku: "TV-5588", category: "Cameras", stock: 64, price: 499, orders: 142, stars: 4, reviews: 88, status: "Published", publishedAt: "2025-04-25T10:10:00" },
  { id: "p9", name: 'Compact Wireless Keyboard', seller: "Keystone Supply", sku: "KEY-241", category: "Computers", stock: 18, price: 1399, orders: 29, stars: 5, reviews: 16, status: "Pending", publishedAt: "2025-04-24T14:14:00" },
  { id: "p10", name: "Graphite Cylinder Speaker", seller: "North Current", sku: "SWPX2-GL", category: "Audio", stock: 85, price: 149.5, orders: 197, stars: 4, reviews: 16, status: "Published", publishedAt: "2025-04-23T08:00:00" },
];

/** Quantidade de produtos nos cartões sem paginação. */
export const SIMPLE_TABLE_ROW_COUNT = 5;

/**
 * "Agora" fixo para o filtro de datas: os dados de exemplo são de abril/2025 e
 * um relógio real esvaziaria a tabela. É o dia do cadastro mais recente.
 */
export const CATALOG_REFERENCE_DATE = "2025-04-25T12:00:00";

export const CATEGORY_FILTER_OPTIONS = ["Electronics", "Fashion", "Home", "Sports", "Beauty"] as const;
export const STATUS_FILTER_OPTIONS: readonly CatalogStatus[] = ["Published", "Pending", "Out of Stock"];
