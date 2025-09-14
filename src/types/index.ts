import { ResourceType, ResourceStatus } from "../constants/ui";

export type { Notification } from "../features/notifications/types";

export interface CloudResource {
  id: string;
  name: string;
  type: ResourceType;
  status: ResourceStatus;
  region: string;
  account: string;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  networkIn: number;
  networkOut: number;
  uptime: number;
  lastUpdated: Date;
  cost: number;
}

export interface MetricData {
  timestamp: string;
  value: number;
  label?: string;
}

export interface ChartData {
  name: string;
  data: MetricData[];
  color: string;
}

export interface DashboardStats {
  totalResources: number;
  runningResources: number;
  errorResources: number;
  totalCost: number;
  avgCpuUsage: number;
  avgMemoryUsage: number;
  activeAlerts: number;
}

export interface FilterOptions {
  status: ResourceStatus[];
  type: ResourceType[];
  region: string[];
  account: string[];
}

export interface SearchFilters {
  searchTerm: string;
  status: ResourceStatus | "all";
  type: ResourceType | "all";
  region: string | "all";
  account: string | "all";
}
