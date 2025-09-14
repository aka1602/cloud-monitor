import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../../organisms/Header";
import Sidebar from "../../organisms/Sidebar";
import { useResponsive } from "../../../hooks/useResponsive";

export interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  unreadNotificationsCount: number;
  onNotificationClick: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  unreadNotificationsCount,
  onNotificationClick,
}) => {
  const { isMobile, isTablet } = useResponsive();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setIsSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        unreadNotificationsCount={unreadNotificationsCount}
        onNotificationClick={onNotificationClick}
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        onMenuClick={handleMenuClick}
        isMobile={isMobile}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          onTabChange={onTabChange}
          isOpen={isMobile ? isSidebarOpen : true}
          onClose={handleSidebarClose}
          isMobile={isMobile}
        />

        <main className="flex-1 overflow-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 sm:p-6 lg:p-8 max-w-full"
          >
            <div className="max-w-7xl mx-auto">{children}</div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
