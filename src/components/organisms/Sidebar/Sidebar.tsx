import React from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../../atoms/Button";
import {
  MAIN_MENU_ITEMS,
  BOTTOM_MENU_ITEMS,
  SYSTEM_STATUS_TEXT,
  MenuItem,
} from "../../../constants/navigation";
import { ButtonVariant, ButtonSize } from "../../../constants/ui";
import { combineClassNames } from "../../../utils/classNames";

export interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isOpen = true,
  onClose,
  isMobile = false,
}) => {
  const renderMenuItem = (item: MenuItem, isBottom = false) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;

    const buttonClasses = combineClassNames(
      "w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 group",
      isActive
        ? "bg-primary-100 text-primary-700 shadow-sm"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
      isMobile ? "justify-start" : "lg:justify-start justify-center"
    );

    const iconClasses = combineClassNames(
      "h-5 w-5 flex-shrink-0",
      isActive ? "text-primary-600" : "group-hover:text-gray-700"
    );

    const labelClasses = combineClassNames(
      "ml-3 transition-opacity duration-200",
      isMobile ? "block" : "hidden lg:block"
    );

    return (
      <motion.button
        key={item.id}
        onClick={() => {
          onTabChange(item.id);
          if (isMobile && onClose) {
            onClose();
          }
        }}
        whileHover={{ x: isActive ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
        className={buttonClasses}
      >
        <div className="relative flex items-center">
          <Icon className={iconClasses} />
          {item.badge && (
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-danger-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
              {item.badge > 9 ? "9+" : item.badge}
            </span>
          )}
        </div>
        <span className={labelClasses}>{item.label}</span>
        {isActive && !isMobile && (
          <motion.div
            layoutId="activeTab"
            className="absolute right-0 w-1 h-6 bg-primary-600 rounded-l-full"
          />
        )}
      </motion.button>
    );
  };

  const renderMobileHeader = () => {
    if (!isMobile) return null;

    return (
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
        <Button
          variant={ButtonVariant.GHOST}
          size={ButtonSize.SMALL}
          icon={X}
          onClick={onClose}
        />
      </div>
    );
  };

  const renderStatusIndicator = () => {
    const containerClasses = combineClassNames(
      "flex items-center space-x-2",
      isMobile ? "justify-start" : "justify-center lg:justify-start"
    );

    const textClasses = combineClassNames(
      "text-xs text-gray-500",
      isMobile ? "block" : "hidden lg:block"
    );

    return (
      <div className="px-3 py-4 border-t border-gray-200">
        <div className={containerClasses}>
          <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
          <span className={textClasses}>{SYSTEM_STATUS_TEXT}</span>
        </div>
      </div>
    );
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white shadow-sm border-r border-gray-200">
      {renderMobileHeader()}

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="space-y-1">
          {MAIN_MENU_ITEMS.map((item) => renderMenuItem(item))}
        </div>
      </nav>

      <div className="px-3 py-4 border-t border-gray-200 space-y-1">
        {BOTTOM_MENU_ITEMS.map((item) => renderMenuItem(item, true))}
      </div>

      {renderStatusIndicator()}
    </div>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden"
              onClick={onClose}
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-64 z-50 lg:hidden"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div
      className={combineClassNames(
        "flex-shrink-0 transition-all duration-300",
        isOpen ? "w-16 lg:w-64" : "w-16"
      )}
    >
      {sidebarContent}
    </div>
  );
};

export default Sidebar;
