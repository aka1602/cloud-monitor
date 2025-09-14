import React from "react";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import Badge from "../../atoms/Badge";
import {
  StatCardColor,
  ChangeType,
  BadgeVariant,
  BadgeSize,
} from "../../../constants/ui";
import { STAT_CARD_COLOR_CLASSES } from "../../../constants/styles";
import { combineClassNames } from "../../../utils/classNames";

export interface StatCardChange {
  value: number;
  type: ChangeType;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: StatCardChange;
  icon: LucideIcon;
  color: StatCardColor;
  subtitle?: string;
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  color,
  subtitle,
  loading = false,
}) => {
  const colorClasses = STAT_CARD_COLOR_CLASSES[color];

  const renderLoadingSkeleton = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="animate-pulse">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          </div>
          <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  );

  const renderChangeIndicator = () => {
    if (!change) return null;

    const badgeVariant =
      change.type === ChangeType.INCREASE
        ? BadgeVariant.SUCCESS
        : BadgeVariant.DANGER;

    const changeSymbol = change.type === ChangeType.INCREASE ? "+" : "-";

    return (
      <div className="flex items-center mt-2">
        <Badge variant={badgeVariant} size={BadgeSize.SMALL}>
          {changeSymbol}
          {Math.abs(change.value)}%
        </Badge>
        <span className="text-xs text-gray-500 ml-2 hidden sm:inline">
          vs last week
        </span>
      </div>
    );
  };

  const renderContent = () => (
    <div className="flex items-center justify-between">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-600 mb-1 truncate">
          {title}
        </p>
        <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 truncate">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-gray-500 truncate">{subtitle}</p>
        )}
        {renderChangeIndicator()}
      </div>
      <div
        className={combineClassNames(
          colorClasses.bg,
          "p-3 rounded-lg flex-shrink-0 ml-4"
        )}
      >
        <Icon
          className={combineClassNames(
            "h-5 w-5 sm:h-6 sm:w-6",
            colorClasses.icon
          )}
        />
      </div>
    </div>
  );

  if (loading) {
    return renderLoadingSkeleton();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={combineClassNames(
        "bg-white rounded-xl shadow-sm border p-4 sm:p-6 hover:shadow-md transition-shadow duration-200",
        colorClasses.border
      )}
    >
      {renderContent()}
    </motion.div>
  );
};

export default StatCard;
