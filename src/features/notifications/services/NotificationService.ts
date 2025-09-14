import { Notification, NotificationService } from "../types";

export class NotificationServiceImpl implements NotificationService {
  private notifications: Notification[] = [];

  constructor(initialNotifications: Notification[] = []) {
    this.notifications = [...initialNotifications];
  }

  getNotifications(): Notification[] {
    return [...this.notifications];
  }

  dismissNotification(id: string): void {
    this.notifications = this.notifications.map((notification) =>
      notification.id === id
        ? { ...notification, dismissed: true }
        : notification
    );
  }

  dismissAllNotifications(): void {
    this.notifications = this.notifications.map((notification) => ({
      ...notification,
      dismissed: true,
    }));
  }

  addNotification(notification: Omit<Notification, "id" | "timestamp">): void {
    const newNotification: Notification = {
      ...notification,
      id: `notification-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`,
      timestamp: new Date(),
    };

    this.notifications = [newNotification, ...this.notifications].slice(0, 50); // Keep only latest 50
  }

  getUnreadCount(): number {
    return this.notifications.filter((n) => !n.dismissed).length;
  }

  getActiveNotifications(): Notification[] {
    return this.notifications.filter((n) => !n.dismissed);
  }

  getDismissedNotifications(): Notification[] {
    return this.notifications.filter((n) => n.dismissed);
  }
}
