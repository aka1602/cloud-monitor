import React from "react";
import {
  LayoutDashboard,
  Server,
  Database,
  HardDrive,
  Network,
  Container,
  BarChart3,
  AlertTriangle,
  Settings,
  HelpCircle,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "servers", label: "Servers", icon: Server },
    { id: "databases", label: "Databases", icon: Database },
    { id: "storage", label: "Storage", icon: HardDrive },
    { id: "network", label: "Network", icon: Network },
    { id: "containers", label: "Containers", icon: Container },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "alerts", label: "Alerts", icon: AlertTriangle },
  ];

  const bottomItems = [
    { id: "settings", label: "Settings", icon: Settings },
    { id: "help", label: "Help", icon: HelpCircle },
  ];

  const renderMenuItem = (item: (typeof menuItems)[0], isBottom = false) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;

    return (
      <button
        key={item.id}
        onClick={() => onTabChange(item.id)}
        className={`
          w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200
          ${
            isActive
              ? "bg-primary-100 text-primary-700 border-r-2 border-primary-600"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }
          ${isBottom ? "justify-center lg:justify-start" : ""}
        `}
      >
        <Icon
          className={`h-5 w-5 ${
            isActive ? "text-primary-600" : ""
          } flex-shrink-0`}
        />
        <span className="ml-3 hidden lg:block">{item.label}</span>
      </button>
    );
  };

  return (
    <div className="bg-white shadow-sm border-r border-gray-200 h-full flex flex-col">
      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="space-y-1">
          {menuItems.map((item) => renderMenuItem(item))}
        </div>
      </nav>

      <div className="px-3 py-4 border-t border-gray-200 space-y-1">
        {bottomItems.map((item) => renderMenuItem(item, true))}
      </div>

      <div className="px-3 py-4 border-t border-gray-200">
        <div className="flex items-center justify-center lg:justify-start space-x-2">
          <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-500 hidden lg:block">
            All Systems Operational
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
