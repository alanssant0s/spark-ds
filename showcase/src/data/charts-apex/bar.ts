import { affix, absoluteAffix, identity, blank, inThousandsKRaw, labelWithValue } from "./formatters";
import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-bar` (Spark), na ordem do original. */
export const barCharts: ChartSpec[] = [
  {
    id: "basic-bar",
    title: "Basic Bar Charts",
    type: "bar",
    height: 350,
    series: [{ name: "iPhone 16", data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380] }],
    options: {
      plotOptions: { bar: { horizontal: true } },
      dataLabels: { enabled: false },
      tooltip: { y: { formatter: affix("", "k Orders") } },
      colors: [role("primary")],
      xaxis: {
        categories: [
          "South Korea", "Canada", "United Kingdom", "Netherlands", "Italy", "France", "Japan",
          "United States", "China", "Germany",
        ],
        axisBorder: { show: false },
      },
      states: { hover: { filter: { type: "none" } } },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -10, left: 0 },
      },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "grouped-bar",
    title: "Grouped Bar Chart",
    type: "bar",
    height: 350,
    series: [
      { name: "iPhone 16", data: [44, 55, 41, 64, 22, 43, 21] },
      { name: "iPhone 16 Pro", data: [53, 32, 33, 52, 13, 44, 32] },
    ],
    options: {
      plotOptions: {
        bar: {
          horizontal: true,
          borderRadius: 6,
          borderRadiusApplication: "end",
          dataLabels: { position: "top" },
        },
      },
      dataLabels: { enabled: true, offsetX: 15, style: { fontSize: "12px", colors: [role("body")] } },
      colors: [role("primary"), role("secondary")],
      stroke: { show: true, width: 2, colors: [role("canvas")] },
      xaxis: {
        categories: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
        axisBorder: { show: false },
      },
      tooltip: { y: { formatter: affix("", " Sales") } },
      legend: { offsetY: 5 },
      states: { hover: { filter: { type: "none" } } },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -10, left: 0 },
      },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "stacked-bar",
    title: "Stacked Bar Chart",
    type: "bar",
    height: 350,
    series: [
      { name: "Marine Sprite", data: [44, 55, 41, 37, 22, 43, 21] },
      { name: "Striking Calf", data: [53, 32, 33, 52, 13, 43, 32] },
      { name: "Tank Picture", data: [12, 17, 11, 9, 15, 11, 20] },
      { name: "Bucket Slope", data: [9, 7, 5, 8, 6, 9, 4] },
      { name: "Reborn Kid", data: [25, 12, 19, 32, 25, 24, 10] },
    ],
    options: {
      plotOptions: { bar: { horizontal: true } },
      stroke: { show: false },
      xaxis: {
        categories: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
        labels: { formatter: affix("", "K") },
        axisBorder: { show: false },
      },
      yaxis: { title: {} },
      colors: [role("primary"), role("secondary"), role("delta"), role("alpha"), role("zeta")],
      tooltip: { y: { formatter: affix("", "K") } },
      fill: { opacity: 1 },
      states: { hover: { filter: { type: "none" } } },
      legend: { position: "top", horizontalAlign: "center", offsetY: -7 },
      grid: {
        borderColor: role("border"),
        padding: { top: -30, right: 0, bottom: -15, left: 0 },
      },
      chart: { stacked: true, toolbar: { show: false } },
    },
  },
  {
    id: "full-stacked-bar",
    title: "100% Stacked Bar Chart",
    type: "bar",
    height: 350,
    series: [
      { name: "Marine Sprite", data: [44, 55, 41, 37, 22, 43, 21] },
      { name: "Striking Calf", data: [53, 32, 33, 52, 13, 43, 32] },
      { name: "Tank Picture", data: [12, 17, 11, 9, 15, 11, 20] },
      { name: "Bucket Slope", data: [9, 7, 5, 8, 6, 9, 4] },
      { name: "Reborn Kid", data: [25, 12, 19, 32, 25, 24, 10] },
    ],
    options: {
      plotOptions: { bar: { horizontal: true } },
      stroke: { width: 1, colors: ["transparent"] },
      xaxis: {
        categories: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
        axisBorder: { show: false },
      },
      colors: [role("delta"), role("beta"), role("primary"), role("secondary"), role("zeta")],
      tooltip: { y: { formatter: affix("", "K") } },
      fill: { opacity: 1 },
      states: { hover: { filter: { type: "none" } } },
      legend: { position: "top", horizontalAlign: "center", offsetY: -7 },
      grid: {
        borderColor: role("border"),
        padding: { top: -30, right: 0, bottom: -15, left: 0 },
      },
      chart: { stacked: true, stackType: "100%", toolbar: { show: false } },
    },
  },
  {
    id: "grouped-stacked-bar",
    title: "Grouped Stacked Bars",
    type: "bar",
    height: 350,
    series: [
      { name: "Q1 Budget", group: "budget", data: [44000, 55000, 41000, 67000, 22000] },
      { name: "Q1 Actual", group: "actual", data: [48000, 50000, 40000, 65000, 25000] },
      { name: "Q2 Budget", group: "budget", data: [13000, 36000, 20000, 8000, 13000] },
      { name: "Q2 Actual", group: "actual", data: [20000, 40000, 25000, 10000, 12000] },
    ],
    options: {
      stroke: { width: 1, colors: [role("onColor")] },
      dataLabels: { formatter: inThousandsKRaw },
      plotOptions: { bar: { horizontal: true } },
      xaxis: {
        categories: ["Online advertising", "Sales Training", "Print advertising", "Catalogs", "Meetings"],
        labels: { formatter: inThousandsKRaw },
      },
      fill: { opacity: 1 },
      colors: [role("primary"), role("secondary"), role("delta"), role("alpha")],
      legend: { position: "top", horizontalAlign: "center", offsetY: -7 },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -15, left: 0 },
      },
      chart: { stacked: true, toolbar: { show: false } },
    },
  },
  {
    id: "negative-bar",
    title: "Bar with Negative Values",
    type: "bar",
    height: 350,
    series: [
      {
        name: "Male",
        data: [0.4, 0.65, 0.76, 0.88, 1.5, 2.1, 2.9, 3.8, 3.9, 4.2, 4, 4.3, 4.1, 4.2, 4.5, 3.9, 3.5, 3],
      },
      {
        name: "Females",
        data: [
          -0.8, -1.05, -1.06, -1.18, -1.4, -2.2, -2.85, -3.7, -3.96, -4.22, -4.3, -4.4, -4.1, -4,
          -4.1, -3.4, -3.1, -2.8,
        ],
      },
    ],
    options: {
      colors: [role("alpha"), role("alpha")],
      plotOptions: { bar: { horizontal: true, barHeight: "80%" } },
      dataLabels: { enabled: false },
      stroke: { width: 1, colors: ["transparent"] },
      yaxis: {
        min: -5,
        max: 5,
        title: { text: "Age", style: { fontSize: "14px", fontWeight: 600 } },
      },
      tooltip: {
        shared: false,
        x: { formatter: identity },
        y: { formatter: absoluteAffix("", "%") },
      },
      xaxis: {
        categories: [
          "85+", "80-84", "75-79", "70-74", "65-69", "60-64", "55-59", "50-54", "45-49", "40-44",
          "35-39", "30-34", "25-29", "20-24", "15-19", "10-14", "5-9", "0-4",
        ],
        title: { text: "Percent", style: { fontSize: "14px", fontWeight: 600 } },
        labels: { formatter: absoluteAffix("", "%", 0) },
        axisBorder: { show: false },
      },
      legend: { offsetY: 7 },
      grid: {
        borderColor: role("border"),
        xaxis: {},
        padding: { top: -20, right: 0, bottom: -15, left: 0 },
      },
      chart: { stacked: true, toolbar: { show: false } },
    },
  },
  {
    id: "reversed-bar",
    title: "Reversed Bar Chart",
    type: "bar",
    height: 350,
    series: [{ data: [400, 430, 448, 470, 540, 580, 690] }],
    options: {
      colors: [role("alpha")],
      annotations: {
        xaxis: [
          {
            x: 500,
            borderColor: role("alpha"),
            label: {
              borderColor: role("alpha"),
              style: { color: role("onColor"), background: role("alpha") },
              text: "X annotation",
            },
          },
        ],
        yaxis: [{ y: "July", y2: "September", label: { text: "Y annotation" } }],
      },
      plotOptions: { bar: { horizontal: true } },
      dataLabels: { enabled: true },
      xaxis: {
        categories: ["June", "July", "August", "September", "October", "November", "December"],
        axisBorder: { show: false },
      },
      grid: {
        borderColor: role("border"),
        xaxis: { lines: { show: true } },
        padding: { top: -20, right: 0, bottom: -15, left: 0 },
      },
      yaxis: { reversed: true, axisTicks: { show: true } },
    },
  },
  {
    id: "image-fill-bar",
    title: "Bar with Image Fill",
    type: "bar",
    height: 350,
    series: [
      {
        name: "iPhones",
        data: [
          2, 4, 3, 4, 3, 5, 5, 6.5, 6, 5, 4, 5, 8, 7, 7, 8, 8, 10, 9, 9, 12, 12, 11, 12, 13, 14,
          16, 14, 15, 17, 19, 21, 12, 12, 11, 12, 13, 14, 16, 14, 15, 17, 19, 21,
        ],
      },
    ],
    options: {
      plotOptions: { bar: { horizontal: true } },
      dataLabels: { enabled: false },
      colors: [role("alpha")],
      stroke: { colors: [role("onColor")], width: 0.2 },
      labels: [
        "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16",
        "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31",
        "32", "33", "34", "35", "36", "37", "38", "39",
      ],
      yaxis: {
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { show: false },
        title: { text: "Weight", style: { fontSize: "14px", fontWeight: 600 } },
      },
      xaxis: { axisBorder: { show: false } },
      grid: {
        borderColor: role("border"),
        position: "back",
        padding: { top: -20, right: 0, bottom: -15, left: 0 },
      },
      // Aproximação: o original preenche com uma foto externa; aqui, cor sólida do tema.
      fill: { type: "solid", opacity: 0.87, colors: [role("gamma")] },
      chart: { toolbar: { show: false }, animations: { enabled: false } },
    },
  },
  {
    id: "datalables-bar",
    title: "Custom DataLabels Bar",
    type: "bar",
    height: 350,
    series: [{ data: [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380] }],
    options: {
      plotOptions: {
        bar: {
          barHeight: "100%",
          distributed: true,
          horizontal: true,
          dataLabels: { position: "bottom" },
        },
      },
      colors: [
        role("primary"), role("secondary"), role("delta"), role("alpha"), role("zeta"),
        role("beta"), role("dark"), role("secondary"), role("gamma"), role("primary"),
      ],
      dataLabels: {
        enabled: true,
        style: { colors: [role("onColor")] },
        formatter: labelWithValue,
        offsetX: 10,
        offsetY: -1,
        dropShadow: { enabled: false },
      },
      stroke: { width: 0, colors: [role("onColor")] },
      xaxis: {
        categories: [
          "South Korea", "Canada", "United Kingdom", "Netherlands", "Italy", "France", "Japan",
          "United States", "China", "India",
        ],
        axisBorder: { show: false },
      },
      yaxis: { labels: { show: false } },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -15, left: 0 },
      },
      tooltip: { x: { show: false }, y: { title: { formatter: blank } } },
    },
  },
  {
    id: "pattern-bar",
    title: "Patterned Bar Chart",
    type: "bar",
    height: 350,
    series: [
      { name: "Marine Sprite", data: [44, 55, 41, 37, 22, 43, 21] },
      { name: "Striking Calf", data: [53, 32, 33, 52, 13, 43, 32] },
      { name: "Tank Picture", data: [12, 17, 11, 9, 15, 11, 20] },
      { name: "Bucket Slope", data: [9, 7, 5, 8, 6, 9, 4] },
    ],
    options: {
      plotOptions: { bar: { horizontal: true, barHeight: "60%" } },
      dataLabels: { enabled: false },
      stroke: { width: 2 },
      xaxis: {
        categories: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
        axisBorder: { show: false },
      },
      yaxis: { title: {} },
      tooltip: { shared: false, y: { formatter: affix("", "K") } },
      colors: [role("primary"), role("secondary"), role("delta"), role("alpha")],
      fill: {
        type: "pattern",
        opacity: 1,
        pattern: { style: ["circles", "slantedLines", "verticalLines", "horizontalLines"] },
      },
      states: { hover: { filter: { type: "none" } } },
      legend: { position: "right" },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -5, left: 0 },
      },
      responsive: [{ breakpoint: 600, options: { legend: { show: false } } }],
      chart: { stacked: true, toolbar: { show: false } },
    },
  },
  {
    id: "bar-markers",
    title: "Bar with Markers",
    type: "bar",
    height: 350,
    series: [
      {
        name: "Actual",
        data: [
          {
            x: "2017",
            y: 12,
            goals: [
              {
                name: "Expected",
                value: 14,
                strokeWidth: 2,
                strokeDashArray: 2,
                strokeColor: role("secondary"),
              },
            ],
          },
          {
            x: "2018",
            y: 44,
            goals: [
              {
                name: "Expected",
                value: 54,
                strokeWidth: 5,
                strokeHeight: 10,
                strokeColor: role("secondary"),
              },
            ],
          },
          {
            x: "2019",
            y: 54,
            goals: [
              {
                name: "Expected",
                value: 52,
                strokeWidth: 10,
                strokeHeight: 0,
                strokeLineCap: "round",
                strokeColor: role("secondary"),
              },
            ],
          },
          {
            x: "2020",
            y: 66,
            goals: [
              {
                name: "Expected",
                value: 61,
                strokeWidth: 10,
                strokeHeight: 0,
                strokeLineCap: "round",
                strokeColor: role("secondary"),
              },
            ],
          },
          {
            x: "2021",
            y: 81,
            goals: [
              {
                name: "Expected",
                value: 66,
                strokeWidth: 10,
                strokeHeight: 0,
                strokeLineCap: "round",
                strokeColor: role("secondary"),
              },
            ],
          },
          {
            x: "2022",
            y: 67,
            goals: [
              {
                name: "Expected",
                value: 70,
                strokeWidth: 5,
                strokeHeight: 10,
                strokeColor: role("secondary"),
              },
            ],
          },
        ],
      },
    ],
    options: {
      plotOptions: { bar: { horizontal: true } },
      colors: [role("primary"), role("secondary"), role("delta"), role("alpha")],
      legend: {
        show: true,
        showForSingleSeries: true,
        customLegendItems: ["Actual", "Expected"],
      },
      xaxis: { axisBorder: { show: false } },
      grid: {
        borderColor: role("border"),
        padding: { top: -20, right: 0, bottom: -15, left: 0 },
      },
    },
  },
];
