export type CartLine = {
  id: string;
  name: string;
  color: string;
  model: string;
  unitPrice: number;
  /** Preço antes do desconto, quando há. */
  originalPrice?: number;
  discountLabel?: string;
  quantity: number;
};

export const CART_LINES: CartLine[] = [
  { id: "cl-1", name: "Ash Linen Armchair", color: "White", model: "128GB", unitPrice: 899, quantity: 1 },
  { id: "cl-2", name: "Navy Over-Ear Headphones", color: "Black", model: "256GB", unitPrice: 989, originalPrice: 1099, discountLabel: "-10%", quantity: 2 },
  { id: "cl-3", name: "Slate Water Bottle", color: "White", model: "44mm", unitPrice: 429, quantity: 3 },
];

export const CART_SHIPPING_PROGRESS = { remaining: "$250", percent: 70 } as const;

export const CART_SUMMARY = {
  subtotal: "$2,427.00",
  itemsLabel: "Subtotal (3 items):",
  saving: "- $110.00",
  tax: "$73.40",
  shipping: "Calculated at checkout",
  total: "$2,390.40",
  bonuses: 239,
  coupon: "ADMINPRO",
  couponDiscount: "10%",
} as const;
