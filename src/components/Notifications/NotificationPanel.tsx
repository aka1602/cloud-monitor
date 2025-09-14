import React from "react";
import {
  X,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { Notification } from "../../types";
import { motion, AnimatePresence } from "framer-motion";

interface NotificationPanelProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
  onDismiss: (id: string) => void;
  onDismissAll: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({
  notifications,
  isOpen,
  onClose,
  onDismiss,
  onDismissAll,
}) => {
  const getNotificationIcon = (type: Notification["type"]) => {
    const iconMap = {
      info: Info,
      warning: AlertTriangle,
      error: XCircle,
      success: CheckCircle,
    };
    return iconMap[type];
  };

  const getNotificationColor = (type: Notification["type"]) => {
    const colorMap = {
      info: "text-primary-600 bg-primary-50 border-primary-200",
      warning: "text-warning-600 bg-warning-50 border-warning-200",
      error: "text-danger-600 bg-danger-50 border-danger-200",
      success: "text-success-600 bg-success-50 border-success-200",
    };
    return colorMap[type];
  };

  const getSeverityBadge = (severity: Notification["severity"]) => {
    const severityMap = {
      low: "bg-gray-100 text-gray-800",
      medium: "bg-warning-100 text-warning-800",
      high: "bg-orange-100 text-orange-800",
      critical: "bg-danger-100 text-danger-800",
    };
    return severityMap[severity];
  };

  const formatTimeAgo = (date: Date) => {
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

  const activeNotifications = notifications.filter((n) => !n.dismissed);
  const dismissedNotifications = notifications.filter((n) => n.dismissed);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-25 z-40"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 flex flex-col"
          >
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Notifications
              </h2>
              <div className="flex items-center space-x-2">
                {activeNotifications.length > 0 && (
                  <button
                    onClick={onDismissAll}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Dismiss All
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {activeNotifications.length > 0 && (
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Active ({activeNotifications.length})
                  </h3>
                  <div className="space-y-3">
                    {activeNotifications.map((notification) => {
                      const Icon = getNotificationIcon(notification.type);
                      return (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 rounded-lg border ${getNotificationColor(
                            notification.type
                          )}`}
                        >
                          <div className="flex items-start space-x-3">
                            <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <p className="text-sm font-medium text-gray-900">
                                  {notification.title}
                                </p>
                                <span
                                  className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getSeverityBadge(
                                    notification.severity
                                  )}`}
                                >
                                  {notification.severity}
                                </span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">
                                {notification.message}
                              </p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center text-xs text-gray-500">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {formatTimeAgo(notification.timestamp)}
                                </div>
                                <button
                                  onClick={() => onDismiss(notification.id)}
                                  className="text-xs text-gray-500 hover:text-gray-700 font-medium"
                                >
                                  Dismiss
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}

              {dismissedNotifications.length > 0 && (
                <div className="p-4 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Dismissed ({dismissedNotifications.length})
                  </h3>
                  <div className="space-y-2">
                    {dismissedNotifications.map((notification) => {
                      const Icon = getNotificationIcon(notification.type);
                      return (
                        <div
                          key={notification.id}
                          className="p-3 rounded-lg bg-gray-50 border border-gray-200 opacity-60"
                        >
                          <div className="flex items-start space-x-3">
                            <Icon className="h-4 w-4 flex-shrink-0 mt-0.5 text-gray-400" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-600">
                                {notification.title}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {formatTimeAgo(notification.timestamp)}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {notifications.length === 0 && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <CheckCircle className="h-12 w-12 mb-4 text-gray-300" />
                  <p className="text-sm font-medium">No notifications</p>
                  <p className="text-xs text-center mt-1">
                    You're all caught up! New alerts will appear here.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationPanel;
