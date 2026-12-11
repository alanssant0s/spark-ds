export type AttributeType = "Dropdown" | "Text" | "Number";

export type AttributeRow = {
  id: string;
  name: string;
  type: AttributeType;
  values: string;
  active: boolean;
  created: { date: string; time: string };
  updated: { date: string; time: string };
  modifiedBy: { name: string; role: string };
};

export const ATTRIBUTE_TYPES: AttributeType[] = ["Dropdown", "Text", "Number"];

export const ATTRIBUTES: AttributeRow[] = [
  { id: "at-1", name: "Color", type: "Dropdown", values: "Red, Blue, Green, Black", active: true, created: { date: "04 Oct, 2025", time: "10:00 AM" }, updated: { date: "09 Oct, 2025", time: "11:30 AM" }, modifiedBy: { name: "Eva Moura", role: "Admin" } },
  { id: "at-2", name: "Size", type: "Dropdown", values: "S, M, L, XL", active: true, created: { date: "03 Oct, 2025", time: "01:20 PM" }, updated: { date: "08 Oct, 2025", time: "10:45 AM" }, modifiedBy: { name: "Lia Duarte", role: "Manager" } },
  { id: "at-3", name: "Material", type: "Text", values: "Cotton, Leather, Metal", active: false, created: { date: "02 Oct, 2025", time: "04:40 PM" }, updated: { date: "06 Oct, 2025", time: "04:10 PM" }, modifiedBy: { name: "Enzo Neri", role: "Editor" } },
  { id: "at-4", name: "Brand", type: "Dropdown", values: "Nike, Apple, Samsung", active: true, created: { date: "01 Oct, 2025", time: "11:05 AM" }, updated: { date: "05 Oct, 2025", time: "01:25 PM" }, modifiedBy: { name: "Lara Duarte", role: "Moderator" } },
  { id: "at-5", name: "Warranty", type: "Number", values: "6 Months, 1 Year, 2 Years", active: true, created: { date: "03 Oct, 2025", time: "08:50 AM" }, updated: { date: "07 Oct, 2025", time: "09:10 AM" }, modifiedBy: { name: "Estela Duarte", role: "Admin" } },
  { id: "at-6", name: "Weight", type: "Number", values: "500g, 1kg, 2kg, 5kg", active: true, created: { date: "05 Oct, 2025", time: "09:00 AM" }, updated: { date: "09 Oct, 2025", time: "01:15 PM" }, modifiedBy: { name: "Nina Pacheco", role: "Editor" } },
  { id: "at-7", name: "Fabric Type", type: "Text", values: "Cotton, Silk, Linen, Polyester", active: true, created: { date: "04 Oct, 2025", time: "02:30 PM" }, updated: { date: "08 Oct, 2025", time: "03:10 PM" }, modifiedBy: { name: "Gabi Alves", role: "Designer" } },
  { id: "at-8", name: "Voltage", type: "Number", values: "110V, 220V, 240V", active: true, created: { date: "01 Oct, 2025", time: "10:20 AM" }, updated: { date: "07 Oct, 2025", time: "09:30 AM" }, modifiedBy: { name: "Eva Moura", role: "Admin" } },
  { id: "at-9", name: "Capacity", type: "Dropdown", values: "250ml, 500ml, 1L, 2L", active: true, created: { date: "03 Oct, 2025", time: "09:40 AM" }, updated: { date: "08 Oct, 2025", time: "05:20 PM" }, modifiedBy: { name: "Denis Duarte", role: "Supervisor" } },
  { id: "at-10", name: "Origin", type: "Dropdown", values: "USA, Germany, China, Japan", active: true, created: { date: "02 Oct, 2025", time: "03:15 PM" }, updated: { date: "09 Oct, 2025", time: "06:45 PM" }, modifiedBy: { name: "Iara Pacheco", role: "Admin" } },
];
