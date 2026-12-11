import { renameSeries, identity, inThousandsK } from "./formatters";
import { role, type ChartSpec, type SeriesData } from "./types";

/** Dados compartilhados por mais de um gráfico. */
const SHARED_DATA_1: SeriesData = [
  [1704078000000, 41], [1704164400000, 77], [1704250800000, 52], [1704337200000, 79],
  [1704423600000, 51], [1704510000000, 70], [1704596400000, 67], [1704682800000, 57],
  [1704769200000, 40], [1704855600000, 58], [1704942000000, 77], [1705028400000, 63],
  [1705114800000, 85], [1705201200000, 82], [1705287600000, 86], [1705374000000, 55],
  [1705460400000, 52], [1705546800000, 61], [1705633200000, 69], [1705719600000, 52],
  [1705806000000, 40], [1705892400000, 49], [1705978800000, 81], [1706065200000, 55],
  [1706151600000, 86], [1706238000000, 71], [1706324400000, 83], [1706410800000, 83],
  [1706497200000, 72], [1706583600000, 89], [1706670000000, 84], [1706756400000, 43],
  [1706842800000, 86], [1706929200000, 65], [1707015600000, 62], [1707102000000, 49],
  [1707188400000, 81], [1707274800000, 61], [1707361200000, 58], [1707447600000, 42],
  [1707534000000, 52], [1707620400000, 77], [1707706800000, 43], [1707793200000, 62],
  [1707879600000, 65], [1707966000000, 57], [1708052400000, 45], [1708138800000, 66],
  [1708225200000, 66], [1708311600000, 84], [1708398000000, 81], [1708484400000, 77],
  [1708570800000, 60], [1708657200000, 67], [1708743600000, 83], [1708830000000, 54],
  [1708916400000, 63], [1709002800000, 85], [1709089200000, 50], [1709175600000, 67],
  [1709262000000, 44], [1709348400000, 84], [1709434800000, 76], [1709521200000, 46],
  [1709607600000, 55], [1709694000000, 66], [1709780400000, 68], [1709866800000, 85],
  [1709953200000, 41], [1710039600000, 73], [1710126000000, 52], [1710212400000, 78],
  [1710298800000, 61], [1710385200000, 71], [1710471600000, 63], [1710558000000, 70],
  [1710644400000, 63], [1710730800000, 58], [1710817200000, 66], [1710903600000, 40],
  [1710990000000, 42], [1711076400000, 80], [1711162800000, 82], [1711249200000, 88],
  [1711335600000, 73], [1711422000000, 55], [1711508400000, 66], [1711594800000, 41],
  [1711681200000, 54], [1711767600000, 63], [1711854000000, 64], [1711940400000, 55],
  [1712026800000, 77], [1712113200000, 85], [1712199600000, 64], [1712286000000, 55],
  [1712372400000, 67], [1712458800000, 49], [1712545200000, 56], [1712631600000, 73],
  [1712718000000, 58], [1712804400000, 54], [1712890800000, 65], [1712977200000, 66],
  [1713063600000, 45], [1713150000000, 51], [1713236400000, 83], [1713322800000, 66],
  [1713409200000, 55], [1713495600000, 83], [1713582000000, 43], [1713668400000, 70],
  [1713754800000, 67], [1713841200000, 74], [1713927600000, 66], [1714014000000, 70],
  [1714100400000, 75], [1714186800000, 86], [1714273200000, 83], [1714359600000, 42],
  [1714446000000, 75], [1714532400000, 47], [1714618800000, 65], [1714705200000, 49],
  [1714791600000, 79], [1714878000000, 77], [1714964400000, 45], [1715050800000, 73],
  [1715137200000, 46], [1715223600000, 62], [1715310000000, 53], [1715396400000, 45],
  [1715482800000, 62], [1715569200000, 69], [1715655600000, 76], [1715742000000, 43],
  [1715828400000, 74], [1715914800000, 79], [1716001200000, 43], [1716087600000, 55],
  [1716174000000, 58], [1716260400000, 90], [1716346800000, 58], [1716433200000, 73],
  [1716519600000, 68], [1716606000000, 65], [1716692400000, 56], [1716778800000, 42],
  [1716865200000, 49], [1716951600000, 69], [1717038000000, 79], [1717124400000, 49],
  [1717210800000, 52], [1717297200000, 76], [1717383600000, 49], [1717470000000, 46],
  [1717556400000, 60], [1717642800000, 57], [1717729200000, 41], [1717815600000, 44],
  [1717902000000, 71], [1717988400000, 43], [1718074800000, 66], [1718161200000, 89],
  [1718247600000, 49], [1718334000000, 41], [1718420400000, 90], [1718506800000, 54],
  [1718593200000, 47], [1718679600000, 46], [1718766000000, 73], [1718852400000, 70],
  [1718938800000, 77], [1719025200000, 81], [1719111600000, 54], [1719198000000, 55],
  [1719284400000, 84], [1719370800000, 82], [1719457200000, 58], [1719543600000, 56],
  [1719630000000, 87], [1719716400000, 60], [1719802800000, 89], [1719889200000, 45],
  [1719975600000, 74],
];

/** Gráficos de `charts-apex-line` (Spark), na ordem do original. */
export const lineCharts: ChartSpec[] = [
  {
    id: "line-chart",
    title: "Simple line chart",
    type: "line",
    height: 380,
    series: [{ name: "Revenue", data: [12, 28, 18, 34, 42, 39, 48, 55, 63] }],
    options: {
      dataLabels: { enabled: false },
      colors: [role("primary")],
      stroke: { width: [2], curve: "smooth" },
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
      },
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
      xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"] },
      responsive: [
        {
          breakpoint: 600,
          options: { chart: { toolbar: { show: false } }, legend: { show: false } },
        },
      ],
      chart: { zoom: { enabled: false } },
    },
  },
  {
    id: "line-chart-datalabel",
    title: "Line with Data Labels",
    type: "line",
    height: 380,
    series: [
      { name: "Revenue - 2024", data: [45, 52, 48, 58, 63, 72, 80] },
      { name: "Expenses - 2024", data: [25, 35, 32, 40, 38, 36, 34] },
    ],
    options: {
      colors: [role("delta"), role("alpha")],
      dataLabels: {
        enabled: true,
        style: { fontSize: "10px", fontWeight: "bold", colors: [role("delta"), role("alpha")] },
        background: { enabled: true, padding: 8, borderRadius: 4 },
        offsetY: 3,
      },
      stroke: { width: [2, 2], curve: "smooth" },
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { top: 0, right: 20, bottom: 0, left: 20 },
      },
      xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"] },
      yaxis: {
        title: {
          text: "Amount (in K)",
          offsetX: 0,
          style: { fontSize: "14px", fontWeight: 500 },
        },
        labels: { offsetX: -7 },
      },
      legend: { position: "top", horizontalAlign: "center", offsetY: 5 },
      responsive: [
        {
          breakpoint: 600,
          options: { chart: { toolbar: { show: false } }, legend: { show: false } },
        },
      ],
      chart: { zoom: { enabled: false }, toolbar: { show: false } },
    },
  },
  {
    id: "line-chart-zoomable",
    title: "Zoomable Timeseries",
    type: "area",
    height: 380,
    series: [
      {
        name: "User Growth",
        data: [
          [1706745600000, 4200000], [1706832000000, 4300000], [1706918400000, 4120000],
          [1707004800000, 4400000], [1707091200000, 4500000], [1707177600000, 4600000],
          [1707264000000, 4380000], [1707350400000, 4450000], [1707436800000, 4700000],
          [1707523200000, 4650000], [1707609600000, 4850000], [1707696000000, 4700000],
          [1707782400000, 4880000], [1707868800000, 4950000], [1707955200000, 5100000],
          [1708041600000, 5050000], [1708128000000, 4980000], [1708214400000, 5200000],
          [1708300800000, 5300000], [1708387200000, 5180000], [1708473600000, 5500000],
          [1708560000000, 5400000], [1708646400000, 5520000], [1708732800000, 5650000],
          [1708819200000, 5800000],
        ],
      },
    ],
    options: {
      plotOptions: { line: {} },
      dataLabels: { enabled: false },
      stroke: { width: [3] },
      markers: { size: 0 },
      colors: [role("alpha")],
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { right: 20 },
      },
      fill: {
        gradient: {
          shadeIntensity: 1,
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0.1,
          stops: [0, 70, 80, 100],
        },
      },
      yaxis: {
        min: 1000000,
        max: 6000000,
        labels: { formatter: inThousandsK },
        title: { text: "Users", offsetX: -5, style: { fontSize: "14px", fontWeight: 500 } },
      },
      xaxis: { type: "datetime" },
      tooltip: { shared: false, y: { formatter: inThousandsK } },
      responsive: [
        {
          breakpoint: 600,
          options: { chart: { toolbar: { show: false } }, legend: { show: false } },
        },
      ],
      chart: { stacked: false, zoom: { enabled: true }, toolbar: { show: true } },
    },
  },
  {
    id: "line-chart-annotations",
    title: "Line Chart with Annotations",
    type: "line",
    height: 380,
    series: [
      {
        name: "Visitors",
        data: [
          { x: 1725148800000, y: 4100 }, { x: 1725494400000, y: 4300 },
          { x: 1725926400000, y: 4500 }, { x: 1726358400000, y: 4700 },
          { x: 1726790400000, y: 4800 }, { x: 1727222400000, y: 4600 },
          { x: 1727740800000, y: 4400 }, { x: 1728518400000, y: 4200 },
          { x: 1728950400000, y: 4000 },
        ],
      },
    ],
    options: {
      annotations: {
        yaxis: [
          {
            y: 4200,
            borderColor: role("primary"),
            label: {
              borderColor: role("primary"),
              style: { color: role("onColor"), background: role("primary"), fontWeight: "bold" },
              text: "Support Level",
            },
          },
        ],
        xaxis: [
          {
            x: 1725667200000,
            borderColor: role("zeta"),
            label: {
              borderColor: role("zeta"),
              style: { color: role("onColor"), background: role("zeta"), fontWeight: "bold" },
              text: "Launch Event",
            },
          },
          {
            x: 1727740800000,
            borderColor: role("beta"),
            label: {
              borderColor: role("beta"),
              style: { color: role("onColor"), background: role("beta"), fontWeight: "bold" },
              orientation: "horizontal",
              text: "Campaign Start",
            },
          },
        ],
        points: [
          {
            x: 1726790400000,
            y: 4800,
            marker: { size: 8, fillColor: role("onColor"), strokeColor: role("alpha") },
            label: {
              borderColor: role("alpha"),
              offsetY: 0,
              style: { color: role("onColor"), background: role("alpha"), fontWeight: "bold" },
              text: "Peak Point",
            },
          },
        ],
      },
      colors: [role("secondary")],
      dataLabels: { enabled: false },
      stroke: { width: 3, curve: "smooth" },
      xaxis: { type: "datetime" },
      yaxis: {
        title: {
          text: "Unique Visitors",
          offsetX: -5,
          style: { fontSize: "14px", fontWeight: 500 },
        },
      },
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { right: 20 },
      },
      responsive: [
        {
          breakpoint: 600,
          options: { chart: { toolbar: { show: false } }, legend: { show: false } },
        },
      ],
      chart: { id: "custom-line-chart", toolbar: { show: false } },
    },
  },
  {
    id: "line-chart-syncing",
    title: "Syncing charts",
    type: "line",
    height: 160,
    series: [
      {
        data: [
          [1714521600000, 28], [1714608000000, 35], [1714694400000, 32], [1714780800000, 30],
          [1714867200000, 34], [1714953600000, 38], [1715040000000, 36], [1715126400000, 40],
          [1715212800000, 42], [1715299200000, 39],
        ],
      },
    ],
    options: {
      colors: [role("primary")],
      stroke: { width: [3], curve: "straight" },
      fill: { opacity: 1 },
      tooltip: {
        followCursor: false,
        theme: "light",
        x: { show: false },
        marker: { show: false },
        y: { formatter: identity },
      },
      xaxis: { type: "datetime", labels: { datetimeFormatter: { day: "dd MMM" } } },
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { right: 20 },
      },
      chart: { id: "fb", group: "social", toolbar: { show: false } },
    },
  },
  {
    id: "line-chart-syncing2",
    title: "Syncing charts",
    type: "line",
    height: 200,
    series: [
      {
        data: [
          [1714521600000, 120], [1714608000000, 160], [1714694400000, 150], [1714780800000, 180],
          [1714867200000, 170], [1714953600000, 200], [1715040000000, 190], [1715126400000, 210],
          [1715212800000, 230], [1715299200000, 240],
        ],
      },
    ],
    options: {
      colors: [role("alpha")],
      dataLabels: { enabled: false },
      tooltip: {
        followCursor: false,
        theme: "light",
        x: { show: false },
        marker: { show: false },
        y: { formatter: identity },
      },
      stroke: { width: [3], curve: "smooth" },
      fill: { gradient: { opacityFrom: 0.6, opacityTo: 0.8 } },
      legend: { position: "top", horizontalAlign: "left" },
      xaxis: { type: "datetime", labels: { datetimeFormatter: { day: "dd MMM" } } },
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { right: 20 },
      },
      chart: { id: "yt", group: "social", toolbar: { show: false } },
    },
  },
  {
    id: "line-chart-gradient",
    title: "Gradient Line Chart",
    type: "line",
    height: 374,
    series: [
      {
        name: "Followers",
        data: [3, 5, 9, 12, 18, 25, 21, 17, 13, 19, 23, 16, 20, 22, 19, 15, 11, 14],
      },
    ],
    options: {
      forecastDataPoints: { count: 7 },
      stroke: { width: 5, curve: "smooth" },
      xaxis: {
        type: "datetime",
        categories: [
          "01/01/2000", "02/01/2000", "03/01/2000", "04/01/2000", "05/01/2000", "06/01/2000",
          "07/01/2000", "08/01/2000", "09/01/2000", "10/01/2000", "11/01/2000", "12/01/2000",
          "01/01/2001", "02/01/2001", "03/01/2001", "04/01/2001", "05/01/2001", "06/01/2001",
        ],
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "dark",
          gradientToColors: [role("primary")],
          shadeIntensity: 1,
          type: "vertical",
          opacityFrom: 0.8,
          opacityTo: 1,
          stops: [0, 100],
        },
      },
      markers: {
        size: 4,
        colors: [role("gamma")],
        strokeColors: role("onColor"),
        strokeWidth: 2,
        hover: { size: 7 },
      },
      yaxis: {
        min: -10,
        max: 40,
        title: {
          text: "Followers Count",
          offsetX: -5,
          style: { fontSize: "14px", fontWeight: 500 },
        },
      },
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { right: 20 },
      },
      responsive: [
        {
          breakpoint: 600,
          options: { chart: { toolbar: { show: false } }, legend: { show: false } },
        },
      ],
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "line-chart-missing",
    title: "Missing / Null values",
    type: "line",
    height: 380,
    series: [
      {
        name: "Slack",
        data: [45, 50, 48, 60, 42, 55, null, 56, null, 60, null, 66, 50, 69, 75, 71],
      },
      {
        name: "Zoom",
        data: [30, 28, 35, null, 25, 42, 39, null, 47, 32, 50, 41, null, 53, 45, 55],
      },
      {
        name: "Notion",
        data: [null, 25, 35, 20, 30, 22, 38, null, 34, 29, 37, 39, 45, 41, 33, 44],
      },
    ],
    options: {
      stroke: { width: [5, 5, 4], curve: "straight" },
      labels: [
        "01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan", "08 Jan", "09 Jan",
        "10 Jan", "11 Jan", "12 Jan", "13 Jan", "14 Jan", "15 Jan", "16 Jan",
      ],
      colors: [role("secondary"), role("beta"), role("delta")],
      grid: {
        row: { colors: ["transparent", "transparent"], opacity: 0.2 },
        borderColor: role("border"),
        padding: { bottom: 5 },
      },
      legend: { offsetY: 5 },
      chart: {
        zoom: { enabled: false },
        animations: { enabled: false },
        toolbar: { show: false },
      },
    },
  },
  {
    id: "line-chart-dashed",
    title: "Dashed Line Chart",
    type: "line",
    height: 380,
    series: [
      { name: "Charging Time", data: [30, 45, 28, 20, 36, 25, 22, 18, 10, 12, 20, 15] },
      {
        name: "Energy Delivered",
        data: [22, 35, 55, 38, 16, 21, 33, 40, 39, 53, 30, 34],
      },
      {
        name: "Sessions Completed",
        data: [60, 50, 65, 85, 58, 40, 70, 60, 90, 63, 48, 52],
      },
    ],
    options: {
      dataLabels: { enabled: false },
      stroke: { width: [3, 5, 3], curve: "straight", dashArray: [0, 8, 5] },
      markers: { size: 0 },
      xaxis: {
        categories: [
          "01 Mar", "02 Mar", "03 Mar", "04 Mar", "05 Mar", "06 Mar", "07 Mar", "08 Mar", "09 Mar",
          "10 Mar", "11 Mar", "12 Mar",
        ],
      },
      colors: [role("primary"), role("secondary"), role("gray")],
      tooltip: {
        y: {
          title: {
            formatter: renameSeries({ "Charging Time": "Charging Time (mins)", "Energy Delivered": "Energy Delivered (kWh)", "Sessions Completed": "Sessions" }),
          },
        },
      },
      grid: { borderColor: role("border") },
      legend: { offsetY: 7 },
      chart: { zoom: { enabled: false }, toolbar: { show: false } },
    },
  },
  {
    id: "line-chart-stepline",
    title: "Stepline Chart",
    type: "line",
    height: 360,
    series: [{ data: [120, 115, 130, 90, 70, 95, 85, 75, 140, 140, 125] }],
    options: {
      stroke: { curve: "stepline" },
      dataLabels: { enabled: false },
      colors: [role("zeta")],
      markers: { hover: { sizeOffset: 4 } },
      grid: { padding: { right: 20 } },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "chart-line2",
    title: "Brush Chart",
    type: "line",
    height: 230,
    series: [{ data: SHARED_DATA_1 }],
    options: {
      colors: [role("secondary")],
      stroke: { width: 3 },
      dataLabels: { enabled: false },
      fill: { opacity: 1 },
      markers: { size: 0 },
      xaxis: { type: "datetime" },
      chart: { id: "chart2", toolbar: { autoSelected: "pan", show: false } },
    },
  },
  {
    id: "chart-line",
    title: "Brush Chart",
    type: "area",
    height: 130,
    series: [{ data: SHARED_DATA_1 }],
    options: {
      colors: [role("secondary")],
      fill: { type: "gradient", gradient: { opacityFrom: 0.91, opacityTo: 0.1 } },
      xaxis: { type: "datetime", tooltip: { enabled: false } },
      yaxis: { tickAmount: 2 },
      chart: {
        id: "chart1",
        brush: { target: "chart2", enabled: true },
        selection: { enabled: true, xaxis: { min: 1710471600000, max: 1715742000000 } },
      },
    },
  },
  {
    id: "line-chart-realtime",
    title: "Realtime Chart",
    type: "line",
    height: 350,
    series: [
      {
        data: [
          [1715385600000, 45], [1715472000000, 66], [1715558400000, 48], [1715644800000, 72],
          [1715731200000, 27], [1715817600000, 64], [1715904000000, 15], [1715990400000, 31],
          [1716076800000, 42], [1716163200000, 23],
        ],
      },
    ],
    options: {
      dataLabels: { enabled: false },
      stroke: { curve: "smooth", width: [3] },
      colors: [role("primary")],
      markers: { size: 0 },
      xaxis: { type: "datetime", range: 777600000 },
      yaxis: { max: 100 },
      legend: { show: false },
      grid: { borderColor: role("border") },
      chart: {
        animations: { enabled: true, easing: "linear", dynamicAnimation: { speed: 2000 } },
        toolbar: { show: false },
        zoom: { enabled: false },
      },
    },
  },
];
