import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-funnel` (Spark), na ordem do original. */
export const funnelCharts: ChartSpec[] = [
  {
    id: "basic-funnel",
    title: "Basic Funnel",
    type: "bar",
    height: 350,
    series: [{ name: "E-commerce Sales", data: [2000, 1700, 1250, 980, 750, 500, 300, 120] }],
    options: {
      colors: [role("primary")],
      plotOptions: { bar: { borderRadius: 0, horizontal: true, barHeight: "80%", isFunnel: true } },
      dataLabels: { enabled: true, dropShadow: { enabled: true } },
      xaxis: {
        categories: [
          "Visited Website", "Viewed Product", "Added to Cart", "Initiated Checkout",
          "Entered Info", "Payment Started", "Payment Completed", "Order Delivered",
        ],
      },
      legend: { show: false },
      grid: { padding: { top: -20, bottom: 0 } },
      chart: { dropShadow: { enabled: false }, toolbar: { show: false } },
    },
  },
  {
    id: "pyramid-funnel",
    title: "Pyramid Funnel",
    type: "bar",
    height: 350,
    series: [{ name: "", data: [100, 300, 500, 720, 850, 970, 1150, 1500] }],
    options: {
      plotOptions: {
        bar: {
          borderRadius: 0,
          horizontal: true,
          distributed: true,
          barHeight: "80%",
          isFunnel: true,
        },
      },
      colors: [
        role("primary"), role("gray"), role("alpha"), role("beta"), role("alpha"), role("delta"),
        role("zeta"), role("secondary"),
      ],
      dataLabels: { enabled: true, dropShadow: { enabled: true } },
      xaxis: {
        categories: [
          "Converted Customers", "Qualified Leads", "Demo Booked", "Webinar Attended",
          "Email Clicked", "Email Opened", "Ad Clicked", "Impressions",
        ],
      },
      legend: { show: false },
      grid: { padding: { top: -20, bottom: 0 } },
      chart: { dropShadow: { enabled: false }, toolbar: { show: false } },
    },
  },
];
