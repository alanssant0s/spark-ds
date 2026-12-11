import type { Tone } from "./types";

export type SellerRow = {
  id: string;
  name: string;
  since: number;
  products: number;
  orders: number;
  /** Nota média; a lista mostra estrelas inteiras e o número entre parênteses. */
  rating: number;
  countryCode: string;
  /** Saldo em milhares de dólares (`92.5` → "$92.5k"). */
  balanceThousands: number;
  rank: string;
  /** Tipo de miniatura da coluna Report: barras ou linha. */
  reportKind: "bar" | "line";
};

export const SELLERS: SellerRow[] = [
  { id: "s-1", name: "Northline Supply", since: 2005, products: 1456, orders: 18120, rating: 4.5, countryCode: "CA", balanceThousands: 92.5, rank: "1st", reportKind: "bar" },
  { id: "s-2", name: "Harbor & Co.", since: 2010, products: 2378, orders: 25892, rating: 3, countryCode: "GB", balanceThousands: 145.7, rank: "2nd", reportKind: "line" },
  { id: "s-3", name: "Fieldnote Goods", since: 2012, products: 3120, orders: 35210, rating: 3.5, countryCode: "IN", balanceThousands: 300.4, rank: "3rd", reportKind: "line" },
  { id: "s-4", name: "Marlowe Studio", since: 2018, products: 1748, orders: 12563, rating: 2, countryCode: "FR", balanceThousands: 78.9, rank: "4th", reportKind: "bar" },
  { id: "s-5", name: "Kinfolk Market", since: 2015, products: 520, orders: 3321, rating: 2, countryCode: "DE", balanceThousands: 56.2, rank: "5th", reportKind: "line" },
  { id: "s-6", name: "Brasa Atelier", since: 2013, products: 520, orders: 3321, rating: 5, countryCode: "US", balanceThousands: 600, rank: "6th", reportKind: "line" },
  { id: "s-7", name: "Lumen & Oak", since: 2020, products: 1400, orders: 30000, rating: 2, countryCode: "IT", balanceThousands: 170.2, rank: "7th", reportKind: "line" },
  { id: "s-8", name: "Sable House", since: 2016, products: 2100, orders: 28950, rating: 2, countryCode: "AU", balanceThousands: 210.3, rank: "8th", reportKind: "bar" },
  { id: "s-9", name: "Porto Mercantile", since: 2017, products: 1900, orders: 22510, rating: 3.5, countryCode: "BR", balanceThousands: 125.4, rank: "9th", reportKind: "bar" },
  { id: "s-10", name: "Vale & Birch", since: 2019, products: 3250, orders: 40300, rating: 4, countryCode: "JP", balanceThousands: 340.7, rank: "10th", reportKind: "line" },
];

export type SellerProduct = {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  orders: number;
  status: "Published" | "Pending" | "Out of Stock";
};

export const SELLER_PRODUCTS: SellerProduct[] = [
  { id: "sp-1", name: "Ash Linen Armchair", category: "Furniture", stock: 15, price: 1299, orders: 45, status: "Published" },
  { id: "sp-2", name: 'Compact Wireless Keyboard', category: "Computers", stock: 18, price: 1399, orders: 29, status: "Pending" },
  { id: "sp-3", name: "Ice Dial Steel Watch", category: "Watches", stock: 24, price: 199, orders: 38, status: "Published" },
  { id: "sp-4", name: 'Matte Mirrorless Camera', category: "Cameras", stock: 64, price: 499, orders: 142, status: "Published" },
  { id: "sp-5", name: "Navy Over-Ear Headphones", category: "Audio", stock: 78, price: 49.95, orders: 210, status: "Published" },
  { id: "sp-6", name: "Articulated Desk Lamp", category: "Lighting", stock: 78, price: 49.95, orders: 198, status: "Out of Stock" },
  { id: "sp-7", name: "Graphite Cylinder Speaker", category: "Audio", stock: 85, price: 149.5, orders: 197, status: "Published" },
  { id: "sp-8", name: "Slate Water Bottle", category: "Drinkware", stock: 120, price: 89, orders: 231, status: "Published" },
  { id: "sp-9", name: "White Leather Sneaker", category: "Footwear", stock: 120, price: 29.99, orders: 243, status: "Published" },
  { id: "sp-10", name: "Navy Flap Backpack", category: "Bags", stock: 150, price: 15.99, orders: 305, status: "Published" },
];

export type SellerMetric = {
  id: string;
  title: string;
  icon: string;
  tone: Tone;
  value: string;
  footLabel: string;
  footValue: string;
};

export const SELLER_DETAIL = {
  name: "Cedar Checkout",
  since: "Since 2017",
  facts: [
    { id: "owner", icon: "tabler:user", label: "Owner:", value: "Theo Alves" },
    { id: "type", icon: "tabler:briefcase", label: "Business Type:", value: "Fashion Retail" },
    { id: "founded", icon: "tabler:calendar", label: "Founded:", value: "2015" },
    { id: "location", icon: "tabler:map-pin", label: "Location:", value: "Los Angeles, USA" },
    { id: "support", icon: "tabler:mail", label: "Support:", value: "help@cedarcheckout.com", link: true },
    { id: "website", icon: "tabler:world", label: "Website:", value: "www.cedarcheckout.com", link: true },
  ],
  metrics: [
    { id: "orders", title: "Orders", icon: "tabler:shopping-cart", tone: "success", value: "1,250", footLabel: "Total Orders", footValue: "15,320" },
    { id: "revenue", title: "Revenue", icon: "tabler:currency-dollar", tone: "warning", value: "$98.7k", footLabel: "Total Revenue", footValue: "$1.2M" },
    { id: "ratings", title: "Ratings", icon: "tabler:star", tone: "info", value: "4.8", footLabel: "Average Rating", footValue: "5k Reviews" },
    { id: "products", title: "Products", icon: "tabler:box", tone: "secondary", value: "350", footLabel: "Total Products", footValue: "750 Variants" },
  ] satisfies SellerMetric[],
} as const;

export const SELLER_OVERVIEW_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
