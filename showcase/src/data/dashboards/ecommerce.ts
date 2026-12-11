import type { ActivityItem, Delta, Tone } from "./types";

export type KpiDefinition = {
  id: string;
  label: string;
  value: string;
  delta: Delta;
  icon: string;
  title: string;
};

export const ECOMMERCE_KPIS: KpiDefinition[] = [
  { id: "orders", label: "Orders", title: "Number of Orders", value: "9,754", delta: { direction: "down", value: "1.89%" }, icon: "tabler:shopping-cart" },
  { id: "revenue", label: "Revenue", title: "Average Revenue", value: "$75.21k", delta: { direction: "down", value: "5.23%" }, icon: "tabler:pig-money" },
  { id: "growth", label: "Growth", title: "Growth", value: "+ 25.08%", delta: { direction: "up", value: "4.87%" }, icon: "tabler:trending-up" },
];

export const WEEKLY_PERFORMANCE_RANGES: { x: string; y: [number, number] }[] = [
  { x: "Mon", y: [28, 45] },
  { x: "Tue", y: [32, 41] },
  { x: "Wed", y: [29, 78] },
  { x: "Thu", y: [30, 46] },
  { x: "Fri", y: [35, 41] },
  { x: "Sat", y: [45, 65] },
  { x: "Sun", y: [41, 56] },
];

export type SalesPeriod = "today" | "month" | "year";

export const SALES_PERIOD_TABS: { id: SalesPeriod; label: string; short: string }[] = [
  { id: "today", label: "Today", short: "1D" },
  { id: "month", label: "Monthly", short: "1M" },
  { id: "year", label: "Annual", short: "1Y" },
];

export type SalesSummaryItem = { id: string; label: string; icon: string; value: string };

export const SALES_SUMMARY: SalesSummaryItem[] = [
  { id: "revenue", label: "Revenue", icon: "tabler:wallet", value: "$78,224.68" },
  { id: "orders", label: "Orders", icon: "tabler:basket", value: "8,541" },
  { id: "growth", label: "Growth Rate", icon: "tabler:trending-up", value: "25.30%" },
];

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export type ProductRow = {
  id: string;
  name: string;
  brand: string;
  price: string;
  quantity: number;
  amount: string;
  status: StockStatus;
  /** Caminho relativo a `import.meta.env.BASE_URL`. */
  image: string;
};

export const TOP_PRODUCTS: ProductRow[] = [
  { id: "p1", name: "Ash Linen Armchair", brand: "Atelier Norte", price: "$499.00", quantity: 34, amount: "$16,966.00", status: "Low Stock", image: "images/products/1.png" },
  { id: "p2", name: "Navy Over-Ear Headphones", brand: "Paper Lantern", price: "$899.00", quantity: 21, amount: "$18,879.00", status: "In Stock", image: "images/products/2.png" },
  { id: "p3", name: "Slate Water Bottle", brand: "Mile Marker", price: "$379.00", quantity: 47, amount: "$17,813.00", status: "In Stock", image: "images/products/3.png" },
  { id: "p4", name: "Articulated Desk Lamp", brand: "Quiet Form", price: "$259.00", quantity: 58, amount: "$15,022.00", status: "Out of Stock", image: "images/products/4.png" },
  { id: "p5", name: "White Leather Sneaker", brand: "Grid & Grain", price: "$315.00", quantity: 64, amount: "$20,160.00", status: "In Stock", image: "images/products/5.png" },
  { id: "p6", name: "Ice Dial Steel Watch", brand: "Casa Larga", price: "$425.00", quantity: 39, amount: "$16,575.00", status: "Low Stock", image: "images/products/6.png" },
  { id: "p7", name: "Navy Flap Backpack", brand: "Little Loom", price: "$289.00", quantity: 52, amount: "$15,028.00", status: "In Stock", image: "images/products/7.png" },
  { id: "p8", name: "Matte Mirrorless Camera", brand: "Frame House", price: "$349.00", quantity: 28, amount: "$9,772.00", status: "Low Stock", image: "images/products/8.png" },
  { id: "p9", name: "Compact Wireless Keyboard", brand: "Keystone Supply", price: "$1,099.00", quantity: 15, amount: "$16,485.00", status: "Out of Stock", image: "images/products/9.png" },
  { id: "p10", name: "Graphite Cylinder Speaker", brand: "North Current", price: "$725.00", quantity: 25, amount: "$18,125.00", status: "In Stock", image: "images/products/10.png" },
  { id: "p11", name: "Ash Linen Armchair", brand: "Atelier Norte", price: "$269.00", quantity: 44, amount: "$11,836.00", status: "In Stock", image: "images/products/1.png" },
  { id: "p12", name: "Navy Over-Ear Headphones", brand: "Paper Lantern", price: "$189.00", quantity: 53, amount: "$10,017.00", status: "Low Stock", image: "images/products/2.png" },
];

export const TOP_PRODUCTS_PAGE_SIZE = 6;

export type OrderStatus = "Completed" | "Pending" | "Cancelled" | "Failed";

export type OrderRow = {
  id: string;
  customer: string;
  email: string;
  date: string;
  amount: string;
  payment: string;
  status: OrderStatus;
};

export const RECENT_ORDERS: OrderRow[] = [
  { id: "#ORD-1023", customer: "Jonas Moura", email: "john@example.com", date: "12 Nov 2025", amount: "$249.00", payment: "Credit Card", status: "Completed" },
  { id: "#ORD-1022", customer: "Fran Moura", email: "emma@example.com", date: "12 Nov 2025", amount: "$179.00", payment: "UPI", status: "Pending" },
  { id: "#ORD-1021", customer: "Fabio Alves", email: "michael@example.com", date: "11 Nov 2025", amount: "$329.00", payment: "PayPal", status: "Completed" },
  { id: "#ORD-1020", customer: "Enzo Neri", email: "sophia@example.com", date: "11 Nov 2025", amount: "$125.00", payment: "Debit Card", status: "Cancelled" },
  { id: "#ORD-1019", customer: "Nina Moura", email: "chris@example.com", date: "10 Nov 2025", amount: "$560.00", payment: "Credit Card", status: "Completed" },
  { id: "#ORD-1018", customer: "Estela Duarte", email: "ava@example.com", date: "10 Nov 2025", amount: "$98.00", payment: "Cash", status: "Pending" },
  { id: "#ORD-1017", customer: "Heitor Moura", email: "liam@example.com", date: "09 Nov 2025", amount: "$412.00", payment: "Net Banking", status: "Completed" },
  { id: "#ORD-1016", customer: "Helena Neri", email: "isabella@example.com", date: "09 Nov 2025", amount: "$255.00", payment: "Credit Card", status: "Failed" },
  { id: "#ORD-1015", customer: "Noa Duarte", email: "oliver@example.com", date: "08 Nov 2025", amount: "$720.00", payment: "UPI", status: "Completed" },
  { id: "#ORD-1014", customer: "Iris Alves", email: "charlotte@example.com", date: "08 Nov 2025", amount: "$138.00", payment: "PayPal", status: "Pending" },
];

export const RECENT_ORDERS_PAGE_SIZE = 5;

export type LocationRevenue = { id: string; country: string; revenue: string; tone: Tone };

export const REVENUE_BY_LOCATION: LocationRevenue[] = [
  { id: "us", country: "United States", revenue: "$48.6k", tone: "info" },
  { id: "uk", country: "United Kingdom", revenue: "$26.4k", tone: "primary" },
  { id: "au", country: "Australia", revenue: "$18.9k", tone: "secondary" },
];

export const RECENT_ACTIVITY: ActivityItem[] = [
  { id: "a1", title: "New Orders Synced from Storefront", description: "1,250 new customer orders were successfully imported from the online store.", author: "Wanda Duarte", icon: "tabler:shopping-cart", tone: "primary" },
  { id: "a2", title: "Payment Gateway Integration Updated", description: "Stripe API upgraded to support faster settlements and improved security tokens.", author: "Greta Duarte", icon: "tabler:credit-card", tone: "success" },
  { id: "a3", title: "Inventory Levels Auto-Synced", description: "All product quantities were updated based on the latest warehouse data.", author: "Denis Moura", icon: "tabler:package", tone: "warning" },
  { id: "a4", title: "New Vendor Accounts Approved", description: "Five new seller accounts were verified and added to the marketplace.", author: "Lia Pacheco", icon: "tabler:user", tone: "info" },
  { id: "a5", title: "Refund Requests Reviewed", description: "27 refund claims were processed successfully with zero pending disputes.", author: "Vera Duarte", icon: "tabler:alert-circle", tone: "danger" },
  { id: "a6", title: "Summer Campaign Launched", description: "The “Summer Deals 2025” campaign is now live across all marketing channels.", author: "Estela Duarte", icon: "tabler:speakerphone", tone: "secondary" },
];

export const ECOMMERCE_ACTIVITY_MENU: { id: string; label: string; danger?: boolean }[] = [
  { id: "log", label: "View Activity Log" },
  { id: "filter", label: "Filter Activities" },
  { id: "export", label: "Export Logs" },
  { id: "clear", label: "Clear Activity", danger: true },
];
