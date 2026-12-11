import { rangeDays, labelWithRangeDays } from "./formatters";
import { role, type ChartSpec } from "./types";

/** Gráficos de `charts-apex-timeline` (Spark), na ordem do original. */
export const timelineCharts: ChartSpec[] = [
  {
    id: "basic-timeline",
    title: "Basic Timeline",
    type: "rangeBar",
    height: 350,
    series: [
      {
        data: [
          { x: "Venue Booking", y: [1717200000000, 1717372800000] },
          { x: "Vendor Coordination", y: [1717459200000, 1717718400000] },
          { x: "Marketing", y: [1717804800000, 1718150400000] },
          { x: "Event Execution", y: [1718236800000, 1718409600000] },
        ],
      },
    ],
    options: {
      colors: [role("primary")],
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: "datetime", axisBorder: { show: false } },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "distributed-timeline",
    title: "Distributed Timeline",
    type: "rangeBar",
    height: 350,
    series: [
      {
        data: [
          { x: "Market Research", y: [1719792000000, 1720137600000] },
          { x: "MVP Design", y: [1720224000000, 1720569600000] },
          { x: "Development Sprint 1", y: [1720483200000, 1721001600000] },
          { x: "Beta Testing", y: [1720915200000, 1721347200000] },
          { x: "Public Launch", y: [1721433600000, 1721865600000] },
        ],
      },
    ],
    options: {
      colors: [role("secondary"), role("alpha"), role("beta"), role("alpha"), role("delta")],
      plotOptions: {
        bar: {
          horizontal: true,
          distributed: true,
          dataLabels: { hideOverflowingLabels: false },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: labelWithRangeDays,
        style: { colors: [role("onColor"), role("onColor")] },
      },
      xaxis: { type: "datetime", axisBorder: { show: false } },
      yaxis: { show: true },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "multi-series-timeline",
    title: "Multi Series Timeline",
    type: "rangeBar",
    height: 350,
    series: [
      {
        name: "Fedex",
        data: [
          { x: "Pickup", y: [1727740800000, 1727827200000] },
          { x: "Transit", y: [1727913600000, 1728259200000] },
          { x: "Delivered", y: [1728345600000, 1728432000000] },
        ],
      },
      {
        name: "DHL",
        data: [
          { x: "Pickup", y: [1727654400000, 1727740800000] },
          { x: "Transit", y: [1727827200000, 1728172800000] },
          { x: "Delivered", y: [1728259200000, 1728345600000] },
        ],
      },
    ],
    options: {
      colors: [role("zeta"), role("secondary")],
      plotOptions: { bar: { horizontal: true } },
      dataLabels: { enabled: true, formatter: rangeDays },
      fill: { type: "solid" },
      xaxis: { type: "datetime", axisBorder: { show: false } },
      legend: { position: "top" },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "advanced-timeline",
    title: "Advanced Timeline",
    type: "rangeBar",
    height: 350,
    series: [
      {
        name: "Team Alpha",
        data: [
          { x: "Planning", y: [1722470400000, 1722643200000] },
          { x: "Development", y: [1722729600000, 1723161600000] },
          { x: "Testing", y: [1723248000000, 1723680000000] },
          { x: "Testing", y: [1723766400000, 1723939200000] },
          { x: "Release Prep", y: [1724025600000, 1724284800000] },
        ],
      },
      {
        name: "Team Beta",
        data: [
          { x: "Planning", y: [1722556800000, 1722816000000] },
          { x: "Development", y: [1722902400000, 1723334400000] },
          {
            x: "Testing",
            y: [1723420800000, 1724112000000],
            goals: [{ name: "UAT Milestone", value: 1723852800000, strokeColor: role("alpha") }],
          },
          { x: "Launch", y: [1724544000000, 1724716800000] },
        ],
      },
      {
        name: "Team Gamma",
        data: [
          { x: "Development", y: [1723680000000, 1724284800000] },
          {
            x: "QA Review",
            y: [1723248000000, 1723593600000],
            goals: [{ name: "QA Blocker", value: 1723420800000, strokeColor: role("beta") }],
          },
        ],
      },
    ],
    options: {
      plotOptions: { bar: { horizontal: true, barHeight: "80%" } },
      colors: [role("alpha"), role("alpha"), role("beta")],
      xaxis: { type: "datetime", axisBorder: { show: false } },
      stroke: { width: 1 },
      fill: { type: "solid", opacity: 0.6 },
      legend: { position: "top", horizontalAlign: "left" },
      chart: { toolbar: { show: false } },
    },
  },
  {
    id: "group-rows-timeline",
    title: "Multiple Series - Group Rows",
    type: "rangeBar",
    height: 350,
    series: [
      {
        name: "Rui Neri",
        data: [{ x: "Operations", y: [1641178800000, 1649991600000] }],
      },
      {
        name: "Lia Pacheco",
        data: [
          { x: "Operations", y: [1650078000000, 1659150000000] },
          { x: "Finance", y: [1625108400000, 1649991600000] },
        ],
      },
      {
        name: "Rui Duarte",
        data: [
          { x: "Operations", y: [1659322800000, 1672455600000] },
          { x: "Finance", y: [1650078000000, 1659150000000] },
          { x: "HR", y: [1614567600000, 1640919600000] },
        ],
      },
      { name: "Otto Farias", data: [{ x: "Finance", y: [1672542000000, 1690686000000] }] },
      { name: "Miguel Leal", data: [{ x: "Finance", y: [1690858800000, 1705287600000] }] },
      { name: "Zeca Pacheco", data: [{ x: "HR", y: [1621047600000, 1627614000000] }] },
      { name: "Breno Leal", data: [{ x: "HR", y: [1627786800000, 1644894000000] }] },
      { name: "Iara Pacheco", data: [{ x: "HR", y: [1644980400000, 1659322800000] }] },
      { name: "Noa Farias", data: [{ x: "HR", y: [1659409200000, 1672542000000] }] },
      { name: "Ivo Pacheco", data: [{ x: "HR", y: [1672628400000, 1682823600000] }] },
      { name: "Davi Pacheco", data: [{ x: "HR", y: [1682910000000, 1690686000000] }] },
      { name: "Vera Alves", data: [{ x: "HR", y: [1690858800000, 1704078000000] }] },
    ],
    options: {
      colors: [
        role("primary"), role("secondary"), role("delta"), role("alpha"), role("zeta"),
        role("beta"), role("dark"), role("gamma"), role("gray"),
      ],
      plotOptions: { bar: { horizontal: true, barHeight: "50%", rangeBarGroupRows: true } },
      fill: { type: "solid" },
      xaxis: { type: "datetime", axisBorder: { show: false } },
      legend: { position: "right" },
      chart: { toolbar: { show: false } },
    },
  },
];
