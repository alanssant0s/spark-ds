import type { PacesChartBuilder } from "../parts/PacesChart";
import { projectOverviewBuilder, projectStatusBuilder } from "./sharedCharts";

export const PROJECT_STATUS_HEIGHT = 237;
export const PROJECT_OVERVIEW_HEIGHT = 307;

export const buildProjectStatus: PacesChartBuilder = projectStatusBuilder(PROJECT_STATUS_HEIGHT);
export const buildProjectOverview: PacesChartBuilder = projectOverviewBuilder(PROJECT_OVERVIEW_HEIGHT);
