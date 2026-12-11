import type { Person, Tone } from "./types";

export type WarehouseStatus = "Operational" | "Maintenance" | "Closed";

export type WarehouseRow = {
  id: string;
  code: string;
  name: string;
  location: string;
  manager: Person;
  contact: string;
  capacity: string;
  availableStock: string;
  stockShipping: string;
  revenue: string;
  status: WarehouseStatus;
};

export const WAREHOUSE_STATUS_TONE: Record<WarehouseStatus, Tone> = {
  Operational: "success",
  Maintenance: "warning",
  Closed: "danger",
};

/** Filtro de status do Spark (rótulos longos) → valor da linha. */
export const WAREHOUSE_STATUS_FILTERS: { label: string; status: WarehouseStatus }[] = [
  { label: "Operational", status: "Operational" },
  { label: "Under Maintenance", status: "Maintenance" },
  { label: "Closed", status: "Closed" },
];

export const WAREHOUSE_LOCATION_FILTERS = ["New York", "Boston", "Los Angeles", "Berlin", "Singapore", "Dubai"] as const;

export const WAREHOUSES: WarehouseRow[] = [
  { id: "wh-1", code: "#WH-001", name: "Central Distribution Hub", location: "New York, USA", manager: { name: "Dora Pacheco", email: "dora.pacheco@company.com" }, contact: "+1 416 555 9876", capacity: "95,000 sq.ft", availableStock: "38,240 units", stockShipping: "12,680 units", revenue: "$1.28M", status: "Operational" },
  { id: "wh-2", code: "#WH-002", name: "East Coast Storage", location: "Boston, USA", manager: { name: "Jonas Duarte", email: "jonas.duarte@company.com" }, contact: "+1 416 555 1234", capacity: "68,000 sq.ft", availableStock: "22,500 units", stockShipping: "9,340 units", revenue: "$870K", status: "Maintenance" },
  { id: "wh-3", code: "#WH-003", name: "West Coast Depot", location: "Los Angeles, USA", manager: { name: "Ivo Duarte", email: "ivo.duarte@company.com" }, contact: "+1 310 555 7654", capacity: "120,000 sq.ft", availableStock: "51,800 units", stockShipping: "14,250 units", revenue: "$1.94M", status: "Closed" },
  { id: "wh-4", code: "#WH-004", name: "Europe Main Hub", location: "Berlin, Germany", manager: { name: "Eva Moura", email: "eva.moura@company.com" }, contact: "+49 30 1234 567", capacity: "88,000 sq.ft", availableStock: "29,400 units", stockShipping: "10,200 units", revenue: "$980K", status: "Operational" },
  { id: "wh-5", code: "#WH-005", name: "Asia-Pacific Logistics", location: "Singapore", manager: { name: "Elisa Duarte", email: "elisa.duarte@company.com" }, contact: "+65 6789 2345", capacity: "102,000 sq.ft", availableStock: "47,600 units", stockShipping: "8,700 units", revenue: "$1.15M", status: "Operational" },
  { id: "wh-6", code: "#WH-006", name: "Middle East Distribution", location: "Dubai, UAE", manager: { name: "Maya Moura", email: "maya.moura@company.com" }, contact: "+971 4 556 7890", capacity: "77,000 sq.ft", availableStock: "33,900 units", stockShipping: "7,850 units", revenue: "$940K", status: "Maintenance" },
  { id: "wh-7", code: "#WH-007", name: "South America Hub", location: "São Paulo, Brazil", manager: { name: "Diego Moura", email: "diego.moura@company.com" }, contact: "+55 11 1234 5678", capacity: "90,000 sq.ft", availableStock: "41,200 units", stockShipping: "11,800 units", revenue: "$1.02M", status: "Operational" },
  { id: "wh-8", code: "#WH-008", name: "Africa Distribution Center", location: "Johannesburg, South Africa", manager: { name: "Wanda Pacheco", email: "wanda.pacheco@company.com" }, contact: "+27 11 555 5678", capacity: "85,000 sq.ft", availableStock: "36,900 units", stockShipping: "9,900 units", revenue: "$895K", status: "Operational" },
  { id: "wh-9", code: "#WH-009", name: "Canada Regional Center", location: "Toronto, Canada", manager: { name: "Vitor Pacheco", email: "vitor.pacheco@company.com" }, contact: "+1 416 555 3456", capacity: "92,000 sq.ft", availableStock: "40,850 units", stockShipping: "10,600 units", revenue: "$1.12M", status: "Operational" },
  { id: "wh-10", code: "#WH-010", name: "Australia Main Warehouse", location: "Sydney, Australia", manager: { name: "Miguel Duarte", email: "miguel.duarte@company.com" }, contact: "+61 2 9876 5432", capacity: "105,000 sq.ft", availableStock: "50,200 units", stockShipping: "12,450 units", revenue: "$1.35M", status: "Operational" },
  { id: "wh-11", code: "#WH-0011", name: "Nordic Storage Facility", location: "Stockholm, Sweden", manager: { name: "Zeca Moura", email: "zeca.moura@company.com" }, contact: "+46 8 5566 7890", capacity: "80,000 sq.ft", availableStock: "34,500 units", stockShipping: "7,450 units", revenue: "$880K", status: "Maintenance" },
  { id: "wh-12", code: "#WH-0012", name: "Central Asia Logistics", location: "Almaty, Kazakhstan", manager: { name: "Rui Alves", email: "rui.alves@company.com" }, contact: "+7 727 234 5678", capacity: "70,000 sq.ft", availableStock: "28,300 units", stockShipping: "8,200 units", revenue: "$760K", status: "Operational" },
  { id: "wh-13", code: "#WH-0013", name: "Japan Coastal Warehouse", location: "Osaka, Japan", manager: { name: "Cora Moura", email: "cora.moura@company.com" }, contact: "+81 6 7890 1234", capacity: "99,000 sq.ft", availableStock: "45,900 units", stockShipping: "11,600 units", revenue: "$1.22M", status: "Operational" },
];
