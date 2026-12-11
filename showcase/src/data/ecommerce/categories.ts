export type CategoryStatus = "Active" | "Inactive";

export type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  products: number;
  orders: string;
  earnings: string;
  modified: { date: string; time: string };
  status: CategoryStatus;
};

export const CATEGORIES: CategoryRow[] = [
  { id: "cat-1", name: "Armchairs", slug: "furniture", products: 5248, orders: "95.6k", earnings: "$40.5M", modified: { date: "18 Apr, 2025", time: "12:24 PM" }, status: "Active" },
  { id: "cat-2", name: "Over-Ear Audio", slug: "electronics", products: 9854, orders: "112.3k", earnings: "$30.4M", modified: { date: "20 Apr, 2025", time: "09:10 AM" }, status: "Active" },
  { id: "cat-3", name: "Drink Bottles", slug: "electronics-smartphones", products: 1324, orders: "50.1k", earnings: "$22.3M", modified: { date: "22 Apr, 2025", time: "11:45 AM" }, status: "Inactive" },
  { id: "cat-4", name: "Task Lamps", slug: "accessories", products: 5123, orders: "70.8k", earnings: "$5.7M", modified: { date: "25 Apr, 2025", time: "08:20 AM" }, status: "Active" },
  { id: "cat-5", name: "Court Sneakers", slug: "furniture-tables", products: 7589, orders: "88.7k", earnings: "$13.2M", modified: { date: "27 Apr, 2025", time: "03:15 PM" }, status: "Inactive" },
  { id: "cat-6", name: "Steel Watches", slug: "appliances", products: 3021, orders: "110.4k", earnings: "$12.1M", modified: { date: "30 Apr, 2025", time: "06:00 PM" }, status: "Active" },
  { id: "cat-7", name: "Day Backpacks", slug: "wearables", products: 6245, orders: "95.3k", earnings: "$8.9M", modified: { date: "28 Apr, 2025", time: "10:45 AM" }, status: "Active" },
  { id: "cat-8", name: "Mirrorless Cameras", slug: "electronics", products: 4890, orders: "67.2k", earnings: "$15.4M", modified: { date: "29 Apr, 2025", time: "02:30 PM" }, status: "Inactive" },
  { id: "cat-9", name: "Compact Keyboards", slug: "gaming", products: 3756, orders: "82.1k", earnings: "$10.7M", modified: { date: "27 Apr, 2025", time: "09:10 AM" }, status: "Active" },
  { id: "cat-10", name: "Cylinder Speakers", slug: "audio", products: 5432, orders: "78.9k", earnings: "$6.3M", modified: { date: "26 Apr, 2025", time: "04:20 PM" }, status: "Active" },
];
