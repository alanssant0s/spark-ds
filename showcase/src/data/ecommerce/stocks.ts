import type { Tone } from "./types";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export type StockRow = {
  id: string;
  name: string;
  supplier: string;
  sku: string;
  category: string;
  available: number;
  lowStockAt: number;
  unitPrice: number;
  status: StockStatus;
  updated: { date: string; time: string };
};

export const STOCK_STATUS_TONE: Record<StockStatus, Tone> = {
  "In Stock": "success",
  "Low Stock": "warning",
  "Out of Stock": "danger",
};

export const STOCK_CATEGORIES = ["Electronics", "Mobiles", "Audio", "Furniture", "Appliances", "Wearables", "Cameras", "Computers", "Accessories"] as const;
export const STOCK_PRICE_RANGES = [
  { value: "0-50", label: "$0 - $50", min: 0, max: 50 },
  { value: "51-150", label: "$51 - $150", min: 51, max: 150 },
  { value: "151-500", label: "$151 - $500", min: 151, max: 500 },
  { value: "501-1000", label: "$501 - $1,000", min: 501, max: 1000 },
  { value: "1000+", label: "$1,000+", min: 1000, max: Number.POSITIVE_INFINITY },
] as const;

export const STOCKS: StockRow[] = [
  { id: "st-1", name: 'Ash Linen Armchair', supplier: "VisionTech", sku: "STK-1001", category: "Electronics", available: 320, lowStockAt: 24, unitPrice: 749, status: "In Stock", updated: { date: "08 Oct, 2025", time: "10:30 AM" } },
  { id: "st-2", name: 'Navy Over-Ear Headphones', supplier: "SoundMax", sku: "STK-1002", category: "Audio", available: 220, lowStockAt: 15, unitPrice: 199, status: "In Stock", updated: { date: "07 Oct, 2025", time: "02:45 PM" } },
  { id: "st-3", name: "Slate Water Bottle", supplier: "Seatwork", sku: "STK-1003", category: "Furniture", available: 0, lowStockAt: 0, unitPrice: 249, status: "Out of Stock", updated: { date: "06 Oct, 2025", time: "09:10 AM" } },
  { id: "st-4", name: "Articulated Desk Lamp", supplier: "TechNova", sku: "STK-1004", category: "Mobiles", available: 510, lowStockAt: 30, unitPrice: 999, status: "In Stock", updated: { date: "05 Oct, 2025", time: "04:00 PM" } },
  { id: "st-5", name: "White Leather Sneaker", supplier: "Low Hum", sku: "STK-1005", category: "Audio", available: 420, lowStockAt: 25, unitPrice: 79, status: "In Stock", updated: { date: "04 Oct, 2025", time: "01:20 PM" } },
  { id: "st-6", name: "Ice Dial Steel Watch", supplier: "CoolWave", sku: "STK-1006", category: "Appliances", available: 85, lowStockAt: 8, unitPrice: 129, status: "Low Stock", updated: { date: "03 Oct, 2025", time: "11:05 AM" } },
  { id: "st-7", name: "Navy Flap Backpack", supplier: "ByteForce", sku: "STK-1007", category: "Computers", available: 90, lowStockAt: 6, unitPrice: 1899, status: "In Stock", updated: { date: "02 Oct, 2025", time: "05:15 PM" } },
  { id: "st-8", name: "Matte Mirrorless Camera", supplier: "ClickTech", sku: "STK-1008", category: "Accessories", available: 410, lowStockAt: 20, unitPrice: 49, status: "In Stock", updated: { date: "01 Oct, 2025", time: "03:40 PM" } },
  { id: "st-9", name: "Compact Wireless Keyboard", supplier: "Glass Room", sku: "STK-1009", category: "Cameras", available: 155, lowStockAt: 12, unitPrice: 349, status: "In Stock", updated: { date: "30 Sep, 2025", time: "01:20 PM" } },
  { id: "st-10", name: "Graphite Cylinder Speaker", supplier: "Open Track", sku: "STK-1010", category: "Wearables", available: 240, lowStockAt: 18, unitPrice: 149, status: "In Stock", updated: { date: "29 Sep, 2025", time: "10:45 AM" } },
  { id: "st-11", name: "Slate Water Bottle II", supplier: "CleanHome", sku: "STK-1011", category: "Home Appliances", available: 25, lowStockAt: 5, unitPrice: 249, status: "Low Stock", updated: { date: "28 Sep, 2025", time: "09:30 AM" } },
];
