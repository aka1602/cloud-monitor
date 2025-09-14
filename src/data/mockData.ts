import { CloudResource, MetricData } from "../types";
import { Notification } from "../features/notifications/types";
import {
  ResourceType,
  ResourceStatus,
  NotificationType,
  NotificationSeverity,
} from "../constants/ui";

const regions = [
  "us-east-1",
  "us-west-2",
  "eu-west-1",
  "ap-southeast-1",
  "ap-northeast-1",
];
const accounts = ["Production", "Staging", "Development", "Testing"];
const resourceTypes: ResourceType[] = [
  ResourceType.SERVER,
  ResourceType.DATABASE,
  ResourceType.STORAGE,
  ResourceType.NETWORK,
  ResourceType.CONTAINER,
];
const statuses: ResourceStatus[] = [
  ResourceStatus.RUNNING,
  ResourceStatus.STOPPED,
  ResourceStatus.ERROR,
  ResourceStatus.WARNING,
  ResourceStatus.MAINTENANCE,
];

const generateRandomMetrics = (): Omit<
  CloudResource,
  "id" | "name" | "type" | "status" | "region" | "account" | "lastUpdated"
> => ({
  cpuUsage: Math.floor(Math.random() * 100),
  memoryUsage: Math.floor(Math.random() * 100),
  diskUsage: Math.floor(Math.random() * 100),
  networkIn: Math.floor(Math.random() * 1000),
  networkOut: Math.floor(Math.random() * 1000),
  uptime: Math.floor(Math.random() * 8760),
  cost: Math.floor(Math.random() * 500) + 10,
});

export const mockResources: CloudResource[] = Array.from(
  { length: 50 },
  (_, i) => ({
    id: `resource-${i + 1}`,
    name: `${resourceTypes[i % resourceTypes.length]}-${String(i + 1).padStart(
      3,
      "0"
    )}`,
    type: resourceTypes[i % resourceTypes.length],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    region: regions[Math.floor(Math.random() * regions.length)],
    account: accounts[Math.floor(Math.random() * accounts.length)],
    lastUpdated: new Date(Date.now() - Math.floor(Math.random() * 86400000)),
    ...generateRandomMetrics(),
  })
);

const generateTimeSeriesData = (
  points: number = 24,
  baseValue: number = 50
): MetricData[] => {
  const now = new Date();
  return Array.from({ length: points }, (_, i) => {
    const timestamp = new Date(now.getTime() - (points - i - 1) * 3600000);
    const variation = (Math.random() - 0.5) * 20;
    const value = Math.max(
      0,
      Math.min(100, baseValue + variation + Math.sin(i * 0.5) * 10)
    );

    return {
      timestamp: timestamp.toISOString(),
      value: Math.round(value * 100) / 100,
      label: timestamp.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  });
};

export const mockChartData = {
  cpuUsage: generateTimeSeriesData(24, 45),
  memoryUsage: generateTimeSeriesData(24, 60),
  networkTraffic: generateTimeSeriesData(24, 30),
  diskIO: generateTimeSeriesData(24, 25),
};

export const resourceDistribution = resourceTypes.map((type) => ({
  name: type.charAt(0).toUpperCase() + type.slice(1),
  value: mockResources.filter((r) => r.type === type).length,
  color: {
    server: "#3b82f6",
    database: "#10b981",
    storage: "#f59e0b",
    network: "#8b5cf6",
    container: "#ef4444",
  }[type],
}));

export const statusDistribution = statuses.map((status) => ({
  name: status.charAt(0).toUpperCase() + status.slice(1),
  value: mockResources.filter((r) => r.status === status).length,
  color: {
    running: "#22c55e",
    stopped: "#6b7280",
    error: "#ef4444",
    warning: "#f59e0b",
    maintenance: "#3b82f6",
  }[status],
}));

const notificationTemplates = [
  {
    type: NotificationType.ERROR,
    title: "Server Down",
    message: "Server {resource} is not responding",
    severity: NotificationSeverity.CRITICAL,
  },
  {
    type: NotificationType.WARNING,
    title: "High CPU Usage",
    message: "CPU usage on {resource} is above 90%",
    severity: NotificationSeverity.HIGH,
  },
  {
    type: NotificationType.WARNING,
    title: "Memory Alert",
    message: "Memory usage on {resource} is above 85%",
    severity: NotificationSeverity.MEDIUM,
  },
  {
    type: NotificationType.INFO,
    title: "Maintenance Scheduled",
    message: "Scheduled maintenance for {resource}",
    severity: NotificationSeverity.LOW,
  },
  {
    type: NotificationType.ERROR,
    title: "Database Connection Failed",
    message: "Unable to connect to database {resource}",
    severity: NotificationSeverity.CRITICAL,
  },
  {
    type: NotificationType.SUCCESS,
    title: "Backup Completed",
    message: "Backup for {resource} completed successfully",
    severity: NotificationSeverity.LOW,
  },
  {
    type: NotificationType.WARNING,
    title: "Disk Space Low",
    message: "Disk space on {resource} is below 20%",
    severity: NotificationSeverity.MEDIUM,
  },
];

export const generateMockNotifications = (): Notification[] => {
  const notifications: Notification[] = [];
  const now = new Date();

  for (let i = 0; i < 10; i++) {
    const template =
      notificationTemplates[
        Math.floor(Math.random() * notificationTemplates.length)
      ];
    const resource =
      mockResources[Math.floor(Math.random() * mockResources.length)];
    const timestamp = new Date(
      now.getTime() - Math.floor(Math.random() * 86400000 * 7)
    );

    notifications.push({
      id: `notification-${i + 1}`,
      type: template.type,
      title: template.title,
      message: template.message.replace("{resource}", resource.name),
      timestamp,
      resourceId: resource.id,
      dismissed: Math.random() > 0.7,
      severity: template.severity,
    });
  }

  return notifications.sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );
};

export const mockNotifications = generateMockNotifications();
