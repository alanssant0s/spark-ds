import type { SparkChartBuilder } from "../parts/SparkChart";
import { projectOverviewBuilder, projectStatusBuilder } from "./sharedCharts";

export const PROJECT_STATUS_HEIGHT = 237;
export const PROJECT_OVERVIEW_HEIGHT = 307;

export const buildProjectStatus: SparkChartBuilder = projectStatusBuilder(PROJECT_STATUS_HEIGHT);
export const buildProjectOverview: SparkChartBuilder = projectOverviewBuilder(PROJECT_OVERVIEW_HEIGHT);
