import { affix } from "./formatters";
import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-bubble` (Spark), na ordem do original. */
export const bubbleCharts: ChartSpec[] = [
  {
    id: "simple-bubble",
    title: "Simple Bubble Charts",
    type: "bubble",
    height: 350,
    series: [
      {
        name: "Bubble 1",
        data: [
          [28, 30, 17], [284, 52, 20], [429, 24, 31], [501, 17, 26], [521, 56, 47], [610, 50, 33],
          [648, 11, 15], [590, 47, 39], [584, 45, 39], [98, 29, 52],
        ],
      },
      {
        name: "Bubble 2",
        data: [
          [646, 55, 28], [63, 22, 23], [169, 48, 46], [655, 27, 71], [426, 43, 56], [403, 53, 73],
          [696, 49, 44], [628, 14, 37], [510, 18, 73], [657, 10, 67],
        ],
      },
      {
        name: "Bubble 3",
        data: [
          [480, 40, 50], [149, 49, 15], [221, 55, 34], [574, 21, 28], [737, 18, 24], [201, 25, 50],
          [297, 45, 56], [216, 51, 60], [203, 46, 65], [212, 13, 18],
        ],
      },
    ],
    options: {
      dataLabels: { enabled: false },
      fill: { opacity: 0.8, gradient: {} },
      colors: [role("primary"), role("secondary"), role("gamma")],
      xaxis: { tickAmount: 12, type: "category" },
      yaxis: { max: 70 },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -5, left: 10 },
      },
      legend: { offsetY: 7 },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "threed-bubble",
    title: "3D Bubble Charts",
    type: "bubble",
    height: 350,
    series: [
      {
        name: "Product 1",
        data: [
          [1486771200000, 29, 34], [1486857600000, 52, 67], [1486944000000, 13, 43],
          [1487030400000, 25, 59], [1487116800000, 53, 35], [1487203200000, 14, 43],
          [1487289600000, 28, 22], [1487376000000, 60, 59], [1487462400000, 39, 75],
          [1487548800000, 42, 57],
        ],
      },
      {
        name: "Product 2",
        data: [
          [1486771200000, 44, 53], [1486857600000, 40, 62], [1486944000000, 43, 69],
          [1487030400000, 18, 71], [1487116800000, 30, 49], [1487203200000, 24, 31],
          [1487289600000, 19, 27], [1487376000000, 38, 43], [1487462400000, 53, 16],
          [1487548800000, 14, 38],
        ],
      },
      {
        name: "Product 3",
        data: [
          [1486771200000, 49, 15], [1486857600000, 40, 37], [1486944000000, 55, 65],
          [1487030400000, 21, 73], [1487116800000, 58, 30], [1487203200000, 14, 22],
          [1487289600000, 26, 70], [1487376000000, 20, 30], [1487462400000, 37, 65],
          [1487548800000, 50, 45],
        ],
      },
      {
        name: "Product 4",
        data: [
          [1486771200000, 10, 29], [1486857600000, 15, 74], [1486944000000, 14, 53],
          [1487030400000, 57, 70], [1487116800000, 13, 35], [1487203200000, 12, 24],
          [1487289600000, 12, 41], [1487376000000, 45, 23], [1487462400000, 22, 42],
          [1487548800000, 21, 37],
        ],
      },
    ],
    options: {
      dataLabels: { enabled: false },
      fill: { type: "gradient" },
      colors: [role("delta"), role("beta"), role("zeta"), role("alpha")],
      xaxis: { tickAmount: 12, type: "datetime", labels: { rotate: 0 } },
      yaxis: { max: 70 },
      legend: { offsetY: 10 },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: 0, left: 10 },
      },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "three-bubble",
    title: "Bubble Charts",
    type: "bubble",
    height: 350,
    series: [
      { name: "Social Campaigns", data: [[150, 300, 35]] },
      { name: "Email Newsletter", data: [[250, 350, 35]] },
      { name: "TV Campaign", data: [[350, 450, 30]] },
      { name: "Google Ads", data: [[450, 250, 25]] },
      { name: "Courses", data: [[500, 500, 30]] },
      { name: "Radio", data: [[600, 250, 28]] },
    ],
    options: {
      plotOptions: { bubble: { minBubbleRadius: 5, maxBubbleRadius: 35 } },
      legend: { show: false },
      dataLabels: { enabled: false },
      fill: { opacity: 0.8 },
      xaxis: { type: "numeric", tickAmount: 7, min: 0, max: 700 },
      yaxis: { tickAmount: 7, min: 0, max: 700 },
      tooltip: { y: { formatter: affix("$", "K") }, z: { title: "Impressions: " } },
      colors: [
        role("primary"),
        role("secondary"),
        role("delta"),
        role("alpha"),
        role("zeta"),
        role("beta"),
      ],
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: 0, left: 5 },
      },
      chart: { fontFamily: "inherit", toolbar: { show: false } },
    },
  },
];
