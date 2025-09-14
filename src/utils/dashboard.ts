import { CloudResource } from "../types";
import { ResourceStatus } from "../constants/ui";

export const calculateDashboardStats = (resources: CloudResource[]) => {
  return {
    totalResources: resources.length,
    runningResources: resources.filter(
      (r) => r.status === ResourceStatus.RUNNING
    ).length,
    errorResources: resources.filter((r) => r.status === ResourceStatus.ERROR)
      .length,
    totalCost: resources.reduce((sum, r) => sum + r.cost, 0),
    avgCpuUsage: Math.round(
      resources.reduce((sum, r) => sum + r.cpuUsage, 0) / resources.length
    ),
    avgMemoryUsage: Math.round(
      resources.reduce((sum, r) => sum + r.memoryUsage, 0) / resources.length
    ),
    activeAlerts: resources.filter(
      (r) =>
        r.status === ResourceStatus.ERROR || r.status === ResourceStatus.WARNING
    ).length,
  };
};

export const formatUptime = (hours: number): string => {
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  return `${days}d ${remainingHours}h`;
};

export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInMinutes = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60)
  );

  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
};
