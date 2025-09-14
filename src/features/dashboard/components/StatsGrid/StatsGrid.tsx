import React from "react";
import StatCard from "../../../../components/molecules/StatCard";
import { useResponsive } from "../../../../hooks/useResponsive";
import { getResponsiveGridColumns } from "../../../../utils/responsive";
import {
  DASHBOARD_STAT_CONFIGS,
  ADDITIONAL_METRICS_CONFIG,
} from "../../../../constants/dashboard";
import { combineClassNames } from "../../../../utils/classNames";

export interface DashboardStats {
  totalResources: number;
  runningResources: number;
  errorResources: number;
  totalCost: number;
  avgCpuUsage: number;
  avgMemoryUsage: number;
  activeAlerts: number;
}

export interface StatsGridProps {
  stats: DashboardStats;
  loading?: boolean;
}

const StatsGrid: React.FC<StatsGridProps> = ({ stats, loading = false }) => {
  const { isMobile, isTablet } = useResponsive();

  const renderMainStatsGrid = () => (
    <div
      className={combineClassNames(
        "grid gap-4 sm:gap-6",
        getResponsiveGridColumns(isMobile, isTablet)
      )}
    >
      {DASHBOARD_STAT_CONFIGS.map((config) => (
        <StatCard
          key={config.title}
          title={config.title}
          value={config.getValue(stats)}
          icon={config.icon}
          color={config.color}
          change={config.change}
          subtitle={config.getSubtitle?.(stats)}
          loading={loading}
        />
      ))}
    </div>
  );

  const renderAdditionalMetric = (
    config: (typeof ADDITIONAL_METRICS_CONFIG)[0]
  ) => (
    <div
      key={config.title}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-600 truncate">
            {config.title}
          </p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">
            {config.getValue(stats)}
          </p>
        </div>
        <div
          className={combineClassNames(
            config.bgColor,
            "p-3 rounded-lg flex-shrink-0 ml-4"
          )}
        >
          <config.icon
            className={combineClassNames(
              "h-5 w-5 sm:h-6 sm:w-6",
              config.iconColor
            )}
          />
        </div>
      </div>
      {config.showProgressBar && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={combineClassNames(
              config.progressColor || "bg-gray-600",
              "h-2 rounded-full transition-all duration-300"
            )}
            style={{ width: `${config.getProgressValue?.(stats) || 0}%` }}
          />
        </div>
      )}
      {config.getSubtitle && (
        <p className="text-xs text-gray-500 mt-2">
          <span className="text-success-600 font-medium">+12%</span> from last
          hour
        </p>
      )}
    </div>
  );

  const renderAdditionalMetrics = () => (
    <div
      className={combineClassNames(
        "grid gap-4 sm:gap-6",
        isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
      )}
    >
      {ADDITIONAL_METRICS_CONFIG.map(renderAdditionalMetric)}
    </div>
  );

  return (
    <div className="space-y-6">
      {renderMainStatsGrid()}
      {renderAdditionalMetrics()}
    </div>
  );
};

export default StatsGrid;
