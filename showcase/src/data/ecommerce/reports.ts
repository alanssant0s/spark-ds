export type ProductViewRow = {
  id: string;
  name: string;
  sku: string;
  price: number;
  /** Nota de 0 a 5; `0` mostra só a contagem de avaliações (sem estrelas). */
  rating: number;
  reviews: number;
  views: string;
  orders: number;
  conversion: string;
  reportKind: "bar" | "line";
};

export const PRODUCT_VIEWS: ProductViewRow[] = [
  { id: "pv-1", name: "Navy Over-Ear Headphones", sku: "FW-54201", price: 129.99, rating: 4, reviews: 54, views: "45.2k", orders: 820, conversion: "7.3%", reportKind: "bar" },
  { id: "pv-2", name: "Slate Water Bottle", sku: "BS-20894", price: 79.5, rating: 2, reviews: 31, views: "28.9k", orders: 410, conversion: "5.8%", reportKind: "line" },
  { id: "pv-3", name: "Articulated Desk Lamp", sku: "GM-77215", price: 49.99, rating: 4, reviews: 67, views: "22.4k", orders: 340, conversion: "6.4%", reportKind: "bar" },
  { id: "pv-4", name: "White Leather Sneaker", sku: "NC-88321", price: 199, rating: 5, reviews: 128, views: "60.1k", orders: 1500, conversion: "9.8%", reportKind: "line" },
  { id: "pv-5", name: "Ice Dial Steel Watch", sku: "AC-90763", price: 249.99, rating: 4, reviews: 94, views: "18.9k", orders: 610, conversion: "6.0%", reportKind: "bar" },
  { id: "pv-6", name: "Navy Flap Backpack", sku: "WC-23815", price: 39.95, rating: 2, reviews: 41, views: "12.3k", orders: 220, conversion: "4.1%", reportKind: "line" },
  { id: "pv-7", name: "Matte Mirrorless Camera", sku: "MK-48519", price: 89, rating: 4, reviews: 77, views: "30.5k", orders: 540, conversion: "7.2%", reportKind: "bar" },
  { id: "pv-8", name: "Compact Wireless Keyboard", sku: "DR-61208", price: 399, rating: 5, reviews: 189, views: "75.9k", orders: 1900, conversion: "10.2%", reportKind: "line" },
  { id: "pv-9", name: "Graphite Cylinder Speaker", sku: "SH-30051", price: 149.99, rating: 0, reviews: 58, views: "21.7k", orders: 470, conversion: "5.5%", reportKind: "bar" },
  { id: "pv-10", name: "Ash Linen Armchair", sku: "MP-12081", price: 219, rating: 0, reviews: 35, views: "15.9k", orders: 310, conversion: "4.7%", reportKind: "line" },
];

export const PRODUCT_VIEW_SALES_FILTERS = ["Top Selling", "Low Selling", "No Sales"] as const;

export type SalesReportRow = {
  id: string;
  date: string;
  orders: number;
  refunds: number;
  avgRevenue: number;
  tax: number;
  revenue: number;
  balance: number;
};

export const SALES_REPORT: SalesReportRow[] = [
  { id: "sr-1", date: "10 July, 2025", orders: 68, refunds: 4, avgRevenue: 18.6, tax: 25.78, revenue: 612.7, balance: 6625.46 },
  { id: "sr-2", date: "09 July, 2025", orders: 85, refunds: 1, avgRevenue: 22.1, tax: 31.85, revenue: 786.35, balance: 6012.76 },
  { id: "sr-3", date: "08 July, 2025", orders: 61, refunds: 3, avgRevenue: 17.4, tax: 23.67, revenue: 531.1, balance: 5226.41 },
  { id: "sr-4", date: "07 July, 2025", orders: 79, refunds: 2, avgRevenue: 20.65, tax: 29.45, revenue: 726.8, balance: 4695.31 },
  { id: "sr-5", date: "06 July, 2025", orders: 53, refunds: 6, avgRevenue: 15.1, tax: 20.89, revenue: 400.55, balance: 3968.51 },
  { id: "sr-6", date: "05 July, 2025", orders: 91, refunds: 4, avgRevenue: 22.5, tax: 32.9, revenue: 851.3, balance: 3567.96 },
  { id: "sr-7", date: "04 July, 2025", orders: 47, refunds: 5, avgRevenue: 16.25, tax: 22.05, revenue: 382.47, balance: 2716.66 },
  { id: "sr-8", date: "03 July, 2025", orders: 82, refunds: 1, avgRevenue: 21.03, tax: 31.11, revenue: 792.65, balance: 2334.19 },
  { id: "sr-9", date: "02 July, 2025", orders: 65, refunds: 3, avgRevenue: 17.92, tax: 24.15, revenue: 583.42, balance: 1541.54 },
  { id: "sr-10", date: "01 July, 2025", orders: 73, refunds: 2, avgRevenue: 19.85, tax: 27.34, revenue: 660.12, balance: 958.12 },
];

export const SALES_CHART_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] as const;
export const SALES_CHART_SERIES = {
  orders: [320, 402, 391, 334, 390, 330],
  refunds: [20, 30, 28, 22, 35, 25],
  averageRevenue: [15.5, 16.2, 15.8, 16, 15.9, 16.3],
  revenue: [4960, 6512, 6182, 5344, 6201, 5379],
  tax: [496, 651, 618, 534, 620, 537],
} as const;

/** Séries do "Seller Overview" (o Paces sorteia; aqui ficam fixas para renderização determinística). */
export const SELLER_OVERVIEW_SERIES = {
  orders: [88, 52, 70, 44, 58, 62, 74, 88, 62, 50, 94, 72],
  earnings: [112.2, 181.5, 169.4, 132, 138.6, 165, 171.6, 83.6, 174.9, 114.4, 158.4, 118.8],
  refunds: [8, 6, 9, 4, 7, 10, 7, 5, 11, 8, 10, 4],
} as const;
