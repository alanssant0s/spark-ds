export type CouponType = "Percentage" | "Fixed" | "Free Shipping";
export type CouponStatus = "Active" | "Upcoming" | "Expired" | "Disabled";

export type CouponRow = {
  code: string;
  description: string;
  type: CouponType;
  /** Texto de exibição (ex.: "20%", "$50"); `null` quando não se aplica. */
  value: string | null;
  /** ISO de data (sem hora). */
  startsOn: string;
  endsOn: string;
  /** `null` = ilimitado. */
  usageLimit: number | null;
  used: number;
  status: CouponStatus;
};

export const COUPON_STATUSES: readonly CouponStatus[] = ["Active", "Expired", "Upcoming", "Disabled"];

export const COUPON_TYPE_OPTIONS: ReadonlyArray<{ value: CouponType; label: string }> = [
  { value: "Percentage", label: "Percentage" },
  { value: "Fixed", label: "Fixed Amount" },
  { value: "Free Shipping", label: "Free Shipping" },
];

export const COUPON_ROWS: CouponRow[] = [
  { code: "SAVE20", description: "Applies to all products", type: "Percentage", value: "20%", startsOn: "2025-05-01", endsOn: "2025-05-31", usageLimit: 500, used: 320, status: "Active" },
  { code: "FREESHIP", description: "Free shipping on orders over $100", type: "Free Shipping", value: null, startsOn: "2025-04-15", endsOn: "2025-07-15", usageLimit: null, used: 230, status: "Upcoming" },
  { code: "WELCOME10", description: "New users get 10% off", type: "Percentage", value: "10%", startsOn: "2025-04-01", endsOn: "2025-12-31", usageLimit: 1000, used: 754, status: "Active" },
  { code: "SUMMER25", description: "25% off on all summer collections", type: "Percentage", value: "25%", startsOn: "2025-05-10", endsOn: "2025-06-30", usageLimit: 800, used: 645, status: "Active" },
  { code: "FLAT50", description: "Flat $50 off on orders above $300", type: "Fixed", value: "$50", startsOn: "2025-03-20", endsOn: "2025-07-20", usageLimit: 500, used: 370, status: "Active" },
  { code: "WINTER15", description: "15% off on winter apparel", type: "Percentage", value: "15%", startsOn: "2024-12-01", endsOn: "2025-02-28", usageLimit: 400, used: 400, status: "Expired" },
  { code: "BULK30", description: "30% off for bulk orders over 10 items", type: "Percentage", value: "30%", startsOn: "2025-06-05", endsOn: "2025-08-05", usageLimit: 200, used: 55, status: "Upcoming" },
  { code: "NEWYEAR40", description: "Flat 40% off for New Year Sale", type: "Percentage", value: "40%", startsOn: "2024-12-25", endsOn: "2025-01-05", usageLimit: 1500, used: 1365, status: "Expired" },
  { code: "APP20", description: "20% off for app users only", type: "Percentage", value: "20%", startsOn: "2025-10-10", endsOn: "2025-12-31", usageLimit: null, used: 120, status: "Active" },
  { code: "VIP100", description: "Exclusive $100 off for VIP members", type: "Fixed", value: "$100", startsOn: "2025-01-01", endsOn: "2025-12-31", usageLimit: 300, used: 85, status: "Active" },
  { code: "FIRSTBUY15", description: "15% off for first purchase", type: "Percentage", value: "15%", startsOn: "2025-08-01", endsOn: "2025-12-31", usageLimit: null, used: 310, status: "Active" },
  { code: "FALL30", description: "30% off on Fall Collection", type: "Percentage", value: "30%", startsOn: "2025-09-01", endsOn: "2025-11-30", usageLimit: 700, used: 180, status: "Upcoming" },
];
