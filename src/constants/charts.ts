export interface ChartConfig {
  title: string;
  color: string;
  suffix?: string;
}

export const LINE_CHART_CONFIGS: Record<string, ChartConfig> = {
  cpuUsage: {
    title: "CPU Usage Trend",
    color: "#3b82f6",
    suffix: "%",
  },
  memoryUsage: {
    title: "Memory Usage Trend",
    color: "#10b981",
    suffix: "%",
  },
  networkTraffic: {
    title: "Network Traffic",
    color: "#f59e0b",
    suffix: " MB/s",
  },
  diskIO: {
    title: "Disk I/O",
    color: "#8b5cf6",
    suffix: " MB/s",
  },
};

export const PIE_CHART_CONFIGS: Record<string, ChartConfig> = {
  resourceDistribution: {
    title: "Resource Distribution",
    color: "",
  },
  statusDistribution: {
    title: "Status Distribution",
    color: "",
  },
};

export const DEFAULT_CHART_HEIGHT = {
  mobile: 250,
  tablet: 300,
  desktop: 350,
};

export const DEFAULT_PIE_CHART_HEIGHT = {
  mobile: 300,
  desktop: 350,
};
