import React from "react";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: "increase" | "decrease";
  };
  icon: LucideIcon;
  color: "blue" | "green" | "yellow" | "red" | "purple";
  subtitle?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  color,
  subtitle,
}) => {
  const colorClasses = {
    blue: {
      bg: "bg-primary-50",
      icon: "text-primary-600",
      border: "border-primary-200",
    },
    green: {
      bg: "bg-success-50",
      icon: "text-success-600",
      border: "border-success-200",
    },
    yellow: {
      bg: "bg-warning-50",
      icon: "text-warning-600",
      border: "border-warning-200",
    },
    red: {
      bg: "bg-danger-50",
      icon: "text-danger-600",
      border: "border-danger-200",
    },
    purple: {
      bg: "bg-purple-50",
      icon: "text-purple-600",
      border: "border-purple-200",
    },
  };

  const classes = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-sm border ${classes.border} p-6 hover:shadow-md transition-shadow duration-200`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          {change && (
            <div className="flex items-center mt-2">
              <span
                className={`text-xs font-medium ${
                  change.type === "increase"
                    ? "text-success-600"
                    : "text-danger-600"
                }`}
              >
                {change.type === "increase" ? "+" : "-"}
                {Math.abs(change.value)}%
              </span>
              <span className="text-xs text-gray-500 ml-1">vs last week</span>
            </div>
          )}
        </div>
        <div className={`${classes.bg} p-3 rounded-lg`}>
          <Icon className={`h-6 w-6 ${classes.icon}`} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
