export type DiscountType = "Percentage" | "Flat" | "BOGO";
export type DiscountStatus = "Active" | "Scheduled" | "Expired" | "Disabled";

export type DiscountRow = {
  name: string;
  description: string;
  type: DiscountType;
  /** Texto de exibição (ex.: "25%", "$10"); `null` quando não se aplica. */
  value: string | null;
  /** ISO de data (sem hora). */
  startsOn: string;
  endsOn: string;
  minPurchase: number;
  /** `null` = sem teto. */
  maxDiscount: number | null;
  status: DiscountStatus;
};

export const DISCOUNT_STATUSES: readonly DiscountStatus[] = ["Active", "Scheduled", "Expired", "Disabled"];

export const DISCOUNT_TYPE_OPTIONS: ReadonlyArray<{ value: DiscountType | "Bundle"; label: string }> = [
  { value: "Percentage", label: "Percentage" },
  { value: "Flat", label: "Flat Amount" },
  { value: "BOGO", label: "Buy One Get One (BOGO)" },
  { value: "Bundle", label: "Bundle Offer" },
];

export const DISCOUNT_ROWS: DiscountRow[] = [
  { name: "Summer Sale", description: "Applicable on all summer collection items", type: "Percentage", value: "25%", startsOn: "2025-05-01", endsOn: "2025-05-31", minPurchase: 50.0, maxDiscount: 150.0, status: "Active" },
  { name: "New User Offer", description: "Only for first purchase customers", type: "Flat", value: "$10", startsOn: "2025-03-10", endsOn: "2025-12-31", minPurchase: 30.0, maxDiscount: 10.0, status: "Active" },
  { name: "Weekend Special", description: "Valid only on Saturdays and Sundays", type: "Percentage", value: "15%", startsOn: "2025-06-01", endsOn: "2025-09-30", minPurchase: 20.0, maxDiscount: 100.0, status: "Scheduled" },
  { name: "Black Friday Mega Deal", description: "Sitewide discount for limited period", type: "Percentage", value: "40%", startsOn: "2025-11-25", endsOn: "2025-11-28", minPurchase: 100.0, maxDiscount: 300.0, status: "Expired" },
  { name: "Holiday Bundle Offer", description: "Buy 2 get 1 free — auto-applied at checkout", type: "BOGO", value: null, startsOn: "2025-12-15", endsOn: "2025-12-31", minPurchase: 0.0, maxDiscount: null, status: "Active" },
  { name: "Flash Friday", description: "Limited-time 24-hour deal", type: "Percentage", value: "30%", startsOn: "2025-02-07", endsOn: "2025-02-07", minPurchase: 20.0, maxDiscount: 120.0, status: "Active" },
  { name: "New Year Celebration", description: "Applicable sitewide for 2025", type: "Flat", value: "$25", startsOn: "2024-12-30", endsOn: "2025-01-05", minPurchase: 50.0, maxDiscount: 25.0, status: "Active" },
  { name: "Student Discount", description: "For verified student accounts", type: "Percentage", value: "10%", startsOn: "2025-01-01", endsOn: "2025-12-31", minPurchase: 10.0, maxDiscount: 50.0, status: "Active" },
  { name: "Referral Reward", description: "Applies on both referrer & referee", type: "Flat", value: "$15", startsOn: "2025-02-01", endsOn: "2025-07-31", minPurchase: 0.0, maxDiscount: 15.0, status: "Active" },
  { name: "Clearance Offer", description: "Applies on clearance and end-of-season items", type: "Percentage", value: "40%", startsOn: "2025-08-01", endsOn: "2025-08-31", minPurchase: 0.0, maxDiscount: 200.0, status: "Expired" },
  { name: "App Exclusive", description: "Only for purchases via mobile app", type: "Flat", value: "$5", startsOn: "2025-03-15", endsOn: "2025-09-15", minPurchase: 25.0, maxDiscount: 5.0, status: "Active" },
  { name: "Weekend Flash Sale", description: "Automatically applied every Friday–Sunday", type: "Percentage", value: "18%", startsOn: "2025-07-01", endsOn: "2025-12-31", minPurchase: 30.0, maxDiscount: 90.0, status: "Scheduled" },
];
