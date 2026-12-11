import type { DateTimeLabel, Tone } from "./types";

export type ProductStatus = "Published" | "Pending" | "Out of Stock";

/** Produto das listagens do catálogo (lista, vendedor, categorias...). */
export type CatalogProduct = {
  id: string;
  name: string;
  seller: string;
  sku: string;
  category: string;
  stock: number;
  price: number;
  orders: number;
  /** Nota de 0 a 5 (estrelas preenchidas). */
  rating: number;
  reviews: number;
  status: ProductStatus;
  published: DateTimeLabel;
};

export const PRODUCT_STATUS_TONE: Record<ProductStatus, Tone> = {
  Published: "success",
  Pending: "warning",
  "Out of Stock": "danger",
};

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  { id: "p-1", name: "Ash Linen Armchair", seller: "Atelier Norte", sku: "WB-10245", category: "Furniture", stock: 56, price: 59.99, orders: 124, rating: 5, reviews: 87, status: "Published", published: { date: "18 Apr, 2025", time: "12:24 PM" } },
  { id: "p-2", name: "Navy Over-Ear Headphones", seller: "Paper Lantern", sku: "SL-89012", category: "Audio", stock: 32, price: 39.49, orders: 78, rating: 4, reviews: 54, status: "Pending", published: { date: "22 Apr, 2025", time: "09:45 AM" } },
  { id: "p-3", name: "Slate Water Bottle", seller: "Mile Marker", sku: "RS-20450", category: "Drinkware", stock: 120, price: 89, orders: 231, rating: 5, reviews: 142, status: "Published", published: { date: "24 Apr, 2025", time: "03:10 PM" } },
  { id: "p-4", name: "Articulated Desk Lamp", seller: "Quiet Form", sku: "FT-67123", category: "Lighting", stock: 78, price: 49.95, orders: 198, rating: 4, reviews: 89, status: "Published", published: { date: "23 Apr, 2025", time: "10:12 AM" } },
  { id: "p-5", name: "White Leather Sneaker", seller: "Grid & Grain", sku: "GM-72109", category: "Footwear", stock: 120, price: 29.99, orders: 243, rating: 3, reviews: 102, status: "Published", published: { date: "19 Apr, 2025", time: "05:56 PM" } },
  { id: "p-6", name: "Ice Dial Steel Watch", seller: "Casa Larga", sku: "FC-31220", category: "Watches", stock: 24, price: 199, orders: 38, rating: 5, reviews: 27, status: "Out of Stock", published: { date: "18 Apr, 2025", time: "11:30 AM" } },
  { id: "p-7", name: "Navy Flap Backpack", seller: "Little Loom", sku: "TY-00788", category: "Bags", stock: 150, price: 15.99, orders: 305, rating: 4, reviews: 120, status: "Published", published: { date: "17 Apr, 2025", time: "04:21 PM" } },
  { id: "p-8", name: 'Matte Mirrorless Camera', seller: "Frame House", sku: "TV-5588", category: "Cameras", stock: 64, price: 499, orders: 142, rating: 4, reviews: 88, status: "Published", published: { date: "25 Apr, 2025", time: "10:10 AM" } },
  { id: "p-9", name: 'Compact Wireless Keyboard', seller: "Keystone Supply", sku: "KEY-241", category: "Computers", stock: 18, price: 1399, orders: 29, rating: 5, reviews: 16, status: "Pending", published: { date: "24 Apr, 2025", time: "02:14 PM" } },
  { id: "p-10", name: "Graphite Cylinder Speaker", seller: "North Current", sku: "SWPX2-GL", category: "Audio", stock: 85, price: 149.5, orders: 197, rating: 4, reviews: 65, status: "Published", published: { date: "23 Apr, 2025", time: "08:00 AM" } },
];

export const PRODUCT_LIST_STATS = [
  { id: "products", title: "Products", value: "2,240", icon: "tabler:package", tone: "primary", delta: "+24 New", deltaTone: "success", footLabel: "Active Listings", footValue: "980" },
  { id: "orders", title: "Orders", value: "8,014", icon: "tabler:shopping-cart", tone: "secondary", delta: "+120 New", deltaTone: "success", footLabel: "Total Orders", footValue: "105K" },
  { id: "sales", title: "Sales", value: "$17,854.22", icon: "tabler:currency-dollar", tone: "success", delta: "+8.2%", deltaTone: "success", footLabel: "Today's Sales", footValue: "$156K" },
  { id: "customers", title: "Customers", value: "3,209", icon: "tabler:users", tone: "info", delta: "+36 New", deltaTone: "success", footLabel: "Total Customers", footValue: "58,320" },
  { id: "revenue", title: "Revenue", value: "$3.50M", icon: "tabler:chart-bar", tone: "warning", delta: "-4.5%", deltaTone: "danger", footLabel: "Total Revenue", footValue: "$12.8M" },
] as const satisfies readonly {
  id: string;
  title: string;
  value: string;
  icon: string;
  tone: Tone;
  delta?: string;
  deltaTone?: Tone;
  footLabel: string;
  footValue: string;
}[];

export const PRODUCT_CATEGORY_OPTIONS = ["Electronics", "Fashion", "Home", "Sports", "Beauty"] as const;
export const PRODUCT_PRICE_RANGES = [
  { value: "0-50", label: "$0 - $50", min: 0, max: 50 },
  { value: "51-150", label: "$51 - $150", min: 51, max: 150 },
  { value: "151-500", label: "$151 - $500", min: 151, max: 500 },
  { value: "500+", label: "$500+", min: 500, max: Number.POSITIVE_INFINITY },
] as const;

/** Produto do grid (com desconto opcional). `price` é o valor final. */
export type GridProduct = {
  id: string;
  name: string;
  /** Percentual de desconto mostrado na etiqueta; `null` quando não há. */
  discountPercent: number | null;
  /** Cor da etiqueta de desconto. */
  discountTone: Tone;
  rating: number;
  reviews: number;
  originalPrice: number;
  price: number;
  /** Cor do preço final. */
  priceTone: Tone;
};

export const GRID_PRODUCTS: GridProduct[] = [
  { id: "g-1", name: "Ash Linen Armchair", discountPercent: 15, discountTone: "success", rating: 3, reviews: 45, originalPrice: 899, price: 764.15, priceTone: "success" },
  { id: "g-2", name: "Navy Over-Ear Headphones", discountPercent: null, discountTone: "danger", rating: 3, reviews: 32, originalPrice: 59.99, price: 44.99, priceTone: "danger" },
  { id: "g-3", name: "Slate Water Bottle", discountPercent: 15, discountTone: "danger", rating: 3, reviews: 58, originalPrice: 49.99, price: 42.49, priceTone: "danger" },
  { id: "g-4", name: "Articulated Desk Lamp", discountPercent: null, discountTone: "danger", rating: 3, reviews: 46, originalPrice: 120, price: 96, priceTone: "danger" },
  { id: "g-5", name: "White Leather Sneaker", discountPercent: null, discountTone: "danger", rating: 4, reviews: 62, originalPrice: 49.99, price: 39.99, priceTone: "danger" },
  { id: "g-6", name: "Ice Dial Steel Watch", discountPercent: 20, discountTone: "danger", rating: 4, reviews: 48, originalPrice: 120, price: 96, priceTone: "danger" },
  { id: "g-7", name: 'Navy Flap Backpack', discountPercent: null, discountTone: "danger", rating: 4, reviews: 65, originalPrice: 1299, price: 1039.2, priceTone: "danger" },
  { id: "g-8", name: "Matte Mirrorless Camera", discountPercent: 20, discountTone: "danger", rating: 4, reviews: 52, originalPrice: 320, price: 256, priceTone: "danger" },
  { id: "g-9", name: 'Compact Wireless Keyboard', discountPercent: null, discountTone: "danger", rating: 4, reviews: 142, originalPrice: 449, price: 359.2, priceTone: "danger" },
  { id: "g-10", name: "Graphite Cylinder Speaker", discountPercent: null, discountTone: "danger", rating: 4, reviews: 54, originalPrice: 89, price: 64, priceTone: "danger" },
  { id: "g-11", name: "Ash Linen Armchair", discountPercent: null, discountTone: "danger", rating: 4, reviews: 128, originalPrice: 249, price: 199, priceTone: "danger" },
  { id: "g-12", name: "Navy Over-Ear Headphones", discountPercent: null, discountTone: "danger", rating: 4, reviews: 87, originalPrice: 199.99, price: 159.99, priceTone: "danger" },
];

export type FacetOption = { label: string; count?: number };

export const GRID_TOTAL_PRODUCTS = "1,025";
export const GRID_LAST_MODIFICATION = "4:55 pm - 22.04.2025";
export const GRID_PAGE_COUNT = 3;

export const GRID_CATEGORY_FACETS: FacetOption[] = [
  { label: "Electronics", count: 8 },
  { label: "Computers", count: 5 },
  { label: "Home & Office", count: 6 },
  { label: "Accessories" },
  { label: "Gaming", count: 9 },
  { label: "Mobile Phones", count: 12 },
  { label: "Appliances" },
];

export const GRID_BRAND_FACETS: FacetOption[] = [
  { label: "Apple", count: 14 },
  { label: "Samsung", count: 20 },
  { label: "Sony" },
  { label: "Dell", count: 7 },
  { label: "HP" },
];

export const GRID_RATING_FACETS = [
  { stars: 5, count: 120 },
  { stars: 4, count: 210 },
  { stars: 3, count: 325 },
  { stars: 2, count: 145 },
  { stars: 1, count: 58 },
] as const;

export const GRID_PRICE_DEFAULTS = { min: 1000, max: 2500, floor: 0, ceiling: 5000 } as const;

/** Produto exibido na página de detalhes. */
export const PRODUCT_DETAILS = {
  name: "Navy Wool Overcoat",
  sku: "COAT-NAVY",
  category: "Apparel",
  stock: 67,
  published: "12 Jul, 2025 09:00 AM",
  orders: "1,428",
  revenue: "$2,350,120.00",
  originalPrice: 1499,
  price: 1299,
  discountLabel: "(13%)",
  stockLabel: "In Stock",
  rating: 5,
  reviewsLabel: "(859 Reviews)",
  intro: [
    "A navy wool overcoat with a notched collar, one dark button, and a folded shoulder that holds its shape.",
    "The cloth is matte, the lining is hidden in the fold, and the coat is cut to layer over a shirt.",
  ],
  details: [
    "Wool cloth, navy.",
    "Notched collar.",
    "Single dark button.",
    "Folded for the shelf.",
    "Matte finish, no logo.",
  ],
  gallerySize: 4,
} as const;

/** Opções e exemplos do formulário "Add Product". */
export const PRODUCT_FORM = {
  skuPlaceholder: "COAT-10058",
  stockPlaceholder: "250",
  discountTypes: ["No Discount", "Flat Discount", "Percentage Discount"],
  categories: ["Furniture", "Electronics", "Fashion"],
  subCategories: ["Coats", "Eyewear", "Notebooks"],
  statuses: ["Published", "Inactive", "Schedule", "Draft"],
  descriptionIntro: "Introducing the",
  descriptionEmphasis: "Navy Wool Overcoat",
  descriptionRest: ", cut in navy wool with a single button.",
  descriptionBody:
    "A folded navy overcoat for the product form: wool cloth, notched collar, and one dark button.",
  descriptionBullets: ["Wool cloth in navy.", "Notched collar and a single button."],
} as const;
