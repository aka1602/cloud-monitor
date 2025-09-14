import { NotificationType, NotificationSeverity } from "../../constants/ui";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  resourceId?: string;
  dismissed: boolean;
  severity: NotificationSeverity;
}

export interface NotificationService {
  getNotifications(): Notification[];
  dismissNotification(id: string): void;
  dismissAllNotifications(): void;
  addNotification(notification: Omit<Notification, "id" | "timestamp">): void;
}
