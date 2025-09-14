import React from "react";
import { Bell, Settings, User, Cloud, Menu } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../../atoms/Button";
import SearchBar from "../../molecules/SearchBar";
import Badge from "../../atoms/Badge";
import {
  ButtonVariant,
  ButtonSize,
  BadgeVariant,
  BadgeSize,
} from "../../../constants/ui";

export interface HeaderProps {
  unreadNotificationsCount: number;
  onNotificationClick: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onMenuClick?: () => void;
  isMobile?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  unreadNotificationsCount,
  onNotificationClick,
  searchTerm,
  onSearchChange,
  onMenuClick,
  isMobile = false,
}) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center space-x-3">
            {isMobile && (
              <Button
                variant={ButtonVariant.GHOST}
                size={ButtonSize.SMALL}
                icon={Menu}
                onClick={onMenuClick}
                className="lg:hidden"
              />
            )}

            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-primary-600 rounded-lg">
                <Cloud className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                  CloudMonitor
                </h1>
                <p className="text-xs text-gray-500 hidden md:block">
                  Real-time Infrastructure Dashboard
                </p>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 max-w-lg mx-4 sm:mx-8 hidden sm:block">
            <SearchBar
              value={searchTerm}
              onChange={onSearchChange}
              placeholder="Search resources, regions, accounts..."
            />
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="sm:hidden">
              <SearchBar
                value={searchTerm}
                onChange={onSearchChange}
                placeholder="Search..."
                className="w-32"
              />
            </div>

            <div className="relative">
              <Button
                variant={ButtonVariant.GHOST}
                size={ButtonSize.SMALL}
                icon={Bell}
                onClick={onNotificationClick}
                className="relative"
              />
              {unreadNotificationsCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1"
                >
                  <Badge
                    variant={BadgeVariant.DANGER}
                    size={BadgeSize.SMALL}
                    className="h-5 w-5 flex items-center justify-center text-xs font-bold rounded-full p-0 min-w-[1.25rem]"
                  >
                    {unreadNotificationsCount > 9
                      ? "9+"
                      : unreadNotificationsCount}
                  </Badge>
                </motion.div>
              )}
            </div>

            <Button
              variant={ButtonVariant.GHOST}
              size={ButtonSize.SMALL}
              icon={Settings}
              className="hidden sm:inline-flex"
            />

            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-gray-900">Akash</p>
                <p className="text-xs text-gray-500">DevOps Engineer</p>
              </div>
              <Button
                variant={ButtonVariant.GHOST}
                size={ButtonSize.SMALL}
                className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-100 text-primary-600 rounded-full p-0 hover:bg-primary-200"
              >
                <User className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="sm:hidden pb-3">
          <SearchBar
            value={searchTerm}
            onChange={onSearchChange}
            placeholder="Search resources, regions, accounts..."
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
