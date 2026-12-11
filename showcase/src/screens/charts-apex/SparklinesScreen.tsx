import { Card, Table, type TableColumn } from "@ds";
import { sparklineRows, type SparklineRow } from "@/data/charts-apex/sparklineTable";
import { sparklinesCharts } from "@/data/charts-apex/sparklines";
import { pickSpec } from "./parts/ChartGrid";
import { ChartView } from "./parts/ChartView";
import { SparklineCell } from "./parts/SparklineCell";

const HEADLINE_IDS = ["spark1", "spark2", "spark3"] as const;

const COLUMNS: TableColumn<SparklineRow>[] = [
  { key: "totalValue", header: "Total Value", render: (row) => row.totalValue },
  { key: "percentage", header: "Percentage of Portfolio", render: (row) => row.percentage },
  {
    key: "trend",
    header: "Last 10 days",
    render: (row) => <SparklineCell spec={pickSpec(sparklinesCharts, row.trendId)} />,
  },
  {
    key: "volume",
    header: "Volume",
    render: (row) => <SparklineCell spec={pickSpec(sparklinesCharts, row.volumeId)} />,
  },
];

/** Paces: charts-apex-sparklines. Três áreas em destaque e uma tabela com miniaturas. */
export default function SparklinesScreen() {
  return (
    <Card flush>
      <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-3">
        {HEADLINE_IDS.map((id) => (
          <ChartView key={id} spec={pickSpec(sparklinesCharts, id)} />
        ))}
      </div>
      <Table
        appearance="flush"
        columns={COLUMNS}
        rows={[...sparklineRows]}
        rowKey={(row) => row.trendId}
        footerLabel={false}
      />
    </Card>
  );
}
