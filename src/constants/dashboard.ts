import {
  Server,
  Activity,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Users,
  LucideIcon,
} from "lucide-react";
import { StatCardColor, ChangeType } from "./ui";

export interface DashboardStatConfig {
  title: string;
  icon: LucideIcon;
  color: StatCardColor;
  change?: {
    value: number;
    type: ChangeType;
  };
  getSubtitle?: (stats: any) => string;
  getValue: (stats: any) => string | number;
}

export const DASHBOARD_STAT_CONFIGS: DashboardStatConfig[] = [
  {
    title: "Total Resources",
    icon: Server,
    color: StatCardColor.BLUE,
    change: { value: 12, type: ChangeType.INCREASE },
    getValue: (stats) => stats.totalResources,
  },
  {
    title: "Running",
    icon: Activity,
    color: StatCardColor.GREEN,
    getValue: (stats) => stats.runningResources,
    getSubtitle: (stats) =>
      `${Math.round(
        (stats.runningResources / stats.totalResources) * 100
      )}% uptime`,
  },
  {
    title: "Monthly Cost",
    icon: DollarSign,
    color: StatCardColor.YELLOW,
    change: { value: 8, type: ChangeType.INCREASE },
    getValue: (stats) => `$${stats.totalCost.toLocaleString()}`,
  },
  {
    title: "Active Alerts",
    icon: AlertTriangle,
    color: StatCardColor.RED,
    change: { value: 15, type: ChangeType.DECREASE },
    getValue: (stats) => stats.activeAlerts,
  },
];

export interface AdditionalMetricConfig {
  title: string;
  icon: LucideIcon;
  bgColor: string;
  iconColor: string;
  getValue: (stats: any) => string | number;
  getSubtitle?: (stats: any) => string;
  showProgressBar?: boolean;
  getProgressValue?: (stats: any) => number;
  progressColor?: string;
}

export const ADDITIONAL_METRICS_CONFIG: AdditionalMetricConfig[] = [
  {
    title: "Avg CPU Usage",
    icon: TrendingUp,
    bgColor: "bg-primary-50",
    iconColor: "text-primary-600",
    getValue: (stats) => `${stats.avgCpuUsage}%`,
    showProgressBar: true,
    getProgressValue: (stats) => stats.avgCpuUsage,
    progressColor: "bg-primary-600",
  },
  {
    title: "Avg Memory Usage",
    icon: Activity,
    bgColor: "bg-success-50",
    iconColor: "text-success-600",
    getValue: (stats) => `${stats.avgMemoryUsage}%`,
    showProgressBar: true,
    getProgressValue: (stats) => stats.avgMemoryUsage,
    progressColor: "bg-success-600",
  },
  {
    title: "Active Users",
    icon: Users,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    getValue: () => "1,247",
    getSubtitle: () => "+12% from last hour",
  },
];

export const DASHBOARD_PAGE_TITLE = "Dashboard";
export const DASHBOARD_PAGE_SUBTITLE =
  "Monitor your cloud infrastructure in real-time";
