import type { ComponentType } from "react";
import type { RouteMap } from "@/routes/types";

/** Título e trilha idênticos aos do tema: "Spark > Tables > <página>" (sem o nível "DataTables"). */
function dataTablesRoute(load: () => Promise<{ default: ComponentType }>, title: string) {
  return { load, title, breadcrumb: ["Tables", title] };
}

export const routes: RouteMap = {
  "tables-custom": { load: () => import("./CustomScreen"), title: "Custom", breadcrumb: ["Tables", "Custom"] },
  "tables-static": { load: () => import("./StaticScreen"), title: "Static Tables", breadcrumb: ["Tables", "Static Tables"] },
  "tables-datatables-basic": dataTablesRoute(() => import("./datatables/BasicScreen"), "Basic"),
  "tables-datatables-export-data": dataTablesRoute(() => import("./datatables/ExportDataScreen"), "Export Data"),
  "tables-datatables-select": dataTablesRoute(() => import("./datatables/SelectScreen"), "Datatables Select"),
  "tables-datatables-ajax": dataTablesRoute(() => import("./datatables/AjaxScreen"), "Ajax"),
  "tables-datatables-javascript": dataTablesRoute(() => import("./datatables/JavascriptSourceScreen"), "Javascript Source"),
  "tables-datatables-rendering": dataTablesRoute(() => import("./datatables/RenderingScreen"), "Data Rendering"),
  "tables-datatables-scroll": dataTablesRoute(() => import("./datatables/ScrollScreen"), "Datatables Scroll"),
  "tables-datatables-fixed-columns": dataTablesRoute(() => import("./datatables/FixedColumnsScreen"), "Fixed Columns"),
  "tables-datatables-fixed-header": dataTablesRoute(() => import("./datatables/FixedHeaderScreen"), "Fixed Header"),
  "tables-datatables-columns": dataTablesRoute(() => import("./datatables/ColumnsScreen"), "Show & Hide Columns"),
  "tables-datatables-child-rows": dataTablesRoute(() => import("./datatables/ChildRowsScreen"), "Child Row"),
  "tables-datatables-column-searching": dataTablesRoute(() => import("./datatables/ColumnSearchingScreen"), "Column Searching"),
  "tables-datatables-range-search": dataTablesRoute(() => import("./datatables/RangeSearchScreen"), "Range Search"),
  "tables-datatables-rows-add": dataTablesRoute(() => import("./datatables/RowsAddScreen"), "Add Rows"),
  "tables-datatables-checkbox-select": dataTablesRoute(() => import("./datatables/CheckboxSelectScreen"), "Checkbox Select"),
};
