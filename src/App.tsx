import React, { useState, useEffect } from "react";
import DashboardLayout from "./components/templates/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import NotificationPanel from "./components/Notifications/NotificationPanel";
import { mockNotifications, generateMockNotifications } from "./data/mockData";
import { NotificationServiceImpl } from "./features/notifications/services/NotificationService";
import { Notification } from "./features/notifications/types";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [notificationService] = useState(
    () => new NotificationServiceImpl(mockNotifications)
  );
  const [notifications, setNotifications] =
    useState<Notification[]>(mockNotifications);
  const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.2) {
        const newNotifications = generateMockNotifications();
        const latestNotification = newNotifications[0];

        if (latestNotification) {
          notificationService.addNotification({
            type: latestNotification.type,
            title: latestNotification.title,
            message: latestNotification.message,
            resourceId: latestNotification.resourceId,
            dismissed: false,
            severity: latestNotification.severity,
          });

          setNotifications(notificationService.getNotifications());
        }
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [notificationService]);

  const handleNotificationDismiss = (id: string) => {
    notificationService.dismissNotification(id);
    setNotifications(notificationService.getNotifications());
  };

  const handleDismissAllNotifications = () => {
    notificationService.dismissAllNotifications();
    setNotifications(notificationService.getNotifications());
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard searchTerm={searchTerm} />;
      case "servers":
      case "databases":
      case "storage":
      case "network":
      case "containers":
      case "analytics":
      case "alerts":
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Page
              </h2>
              <p className="text-gray-600">
                This page is under construction. The dashboard shows the main
                functionality.
              </p>
            </div>
          </div>
        );
      default:
        return <Dashboard searchTerm={searchTerm} />;
    }
  };

  return (
    <>
      <DashboardLayout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        unreadNotificationsCount={notificationService.getUnreadCount()}
        onNotificationClick={() => setIsNotificationPanelOpen(true)}
      >
        {renderContent()}
      </DashboardLayout>

      <NotificationPanel
        notifications={notifications}
        isOpen={isNotificationPanelOpen}
        onClose={() => setIsNotificationPanelOpen(false)}
        onDismiss={handleNotificationDismiss}
        onDismissAll={handleDismissAllNotifications}
      />
    </>
  );
}

export default App;
