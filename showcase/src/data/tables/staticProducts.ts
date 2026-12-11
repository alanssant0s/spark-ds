/** Cor semântica do selo de status (`badge-label bg-<tom>/10 text-<tom>`). */
export type StatusTone = "success" | "warning" | "info";

export interface StaticProduct {
  name: string;
  category: string;
  /** Preço já formatado, como exibido. */
  price: string;
  stock: number;
  rating: number;
  status: string;
  statusTone: StatusTone;
}

export interface ProductVariant {
  variant: string;
  color: string;
  sku: string;
  stock: number;
}

/** Produtos do cartão "Basic Table". */
export const BASIC_PRODUCTS: readonly StaticProduct[] = [
  { name: "Wireless Headphones", category: "Electronics", price: "$99.00", stock: 120, rating: 4.5, status: "Active", statusTone: "success" },
  { name: "Running Shoes", category: "Footwear", price: "$59.99", stock: 80, rating: 4.2, status: "Active", statusTone: "success" },
  { name: "Smartwatch", category: "Wearables", price: "$129.00", stock: 0, rating: 4.0, status: "Out of Stock", statusTone: "warning" },
  { name: "Gaming Mouse", category: "Accessories", price: "$39.50", stock: 250, rating: 4.7, status: "Active", statusTone: "success" },
  { name: "Office Chair", category: "Furniture", price: "$149.00", stock: 35, rating: 4.3, status: "Active", statusTone: "success" },
];

/** Produtos dos demais cartões (variantes, listras, hover...). */
export const INVENTORY_PRODUCTS: readonly StaticProduct[] = [
  { name: "Bluetooth Speaker", category: "Audio", price: "$49.00", stock: 200, rating: 4.6, status: "Active", statusTone: "success" },
  { name: "Leather Wallet", category: "Accessories", price: "$29.99", stock: 150, rating: 4.3, status: "Active", statusTone: "success" },
  { name: "Fitness Tracker", category: "Wearables", price: "$89.00", stock: 60, rating: 4.1, status: "Limited Stock", statusTone: "warning" },
  { name: "4K Monitor", category: "Electronics", price: "$349.00", stock: 30, rating: 4.8, status: "Active", statusTone: "success" },
  { name: "Standing Desk", category: "Furniture", price: "$499.00", stock: 10, rating: 4.4, status: "New", statusTone: "info" },
];

/** Quantos produtos do catálogo aparecem nos cartões curtos (3 linhas). */
export const SHORT_TABLE_ROW_COUNT = 3;

export const SHORT_PRODUCTS: readonly StaticProduct[] = INVENTORY_PRODUCTS.slice(0, SHORT_TABLE_ROW_COUNT);

/** Variantes do "Bluetooth Speaker" mostradas na tabela aninhada. */
export const SPEAKER_VARIANTS: readonly ProductVariant[] = [
  { variant: "Mini", color: "Black", sku: "SPK-M-BLK", stock: 80 },
  { variant: "Standard", color: "Blue", sku: "SPK-S-BLU", stock: 120 },
];
