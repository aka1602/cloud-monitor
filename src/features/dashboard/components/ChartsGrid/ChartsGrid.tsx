import React from "react";
import LineChart from "../../../../components/Charts/LineChart";
import PieChart from "../../../../components/Charts/PieChart";
import { useResponsive } from "../../../../hooks/useResponsive";
import { MetricData } from "../../../../types";
import {
  LINE_CHART_CONFIGS,
  PIE_CHART_CONFIGS,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_PIE_CHART_HEIGHT,
} from "../../../../constants/charts";
import { combineClassNames } from "../../../../utils/classNames";

export interface ChartsData {
  cpuUsage: MetricData[];
  memoryUsage: MetricData[];
  networkTraffic: MetricData[];
  diskIO: MetricData[];
}

export interface DistributionData {
  name: string;
  value: number;
  color: string;
}

export interface ChartsGridProps {
  chartsData: ChartsData;
  resourceDistribution: DistributionData[];
  statusDistribution: DistributionData[];
}

const ChartsGrid: React.FC<ChartsGridProps> = ({
  chartsData,
  resourceDistribution,
  statusDistribution,
}) => {
  const { isMobile, isTablet } = useResponsive();

  const getChartHeight = () => {
    if (isMobile) return DEFAULT_CHART_HEIGHT.mobile;
    if (isTablet) return DEFAULT_CHART_HEIGHT.tablet;
    return DEFAULT_CHART_HEIGHT.desktop;
  };

  const getPieChartHeight = () => {
    return isMobile
      ? DEFAULT_PIE_CHART_HEIGHT.mobile
      : DEFAULT_PIE_CHART_HEIGHT.desktop;
  };

  const getGridClasses = () => {
    return combineClassNames(
      "grid gap-6",
      isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
    );
  };

  const renderLineCharts = () => {
    const mainCharts = [
      { key: "cpuUsage", data: chartsData.cpuUsage },
      { key: "memoryUsage", data: chartsData.memoryUsage },
    ];

    const additionalCharts = [
      { key: "networkTraffic", data: chartsData.networkTraffic },
      { key: "diskIO", data: chartsData.diskIO },
    ];

    return (
      <>
        <div className={getGridClasses()}>
          {mainCharts.map(({ key, data }) => {
            const config = LINE_CHART_CONFIGS[key];
            return (
              <LineChart
                key={key}
                data={data}
                title={config.title}
                color={config.color}
                height={getChartHeight()}
                suffix={config.suffix}
              />
            );
          })}
        </div>

        {!isMobile ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {additionalCharts.map(({ key, data }) => {
              const config = LINE_CHART_CONFIGS[key];
              return (
                <LineChart
                  key={key}
                  data={data}
                  title={config.title}
                  color={config.color}
                  height={getChartHeight()}
                  suffix={config.suffix}
                />
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {additionalCharts.map(({ key, data }) => {
              const config = LINE_CHART_CONFIGS[key];
              return (
                <LineChart
                  key={key}
                  data={data}
                  title={config.title}
                  color={config.color}
                  height={getChartHeight()}
                  suffix={config.suffix}
                />
              );
            })}
          </div>
        )}
      </>
    );
  };

  const renderPieCharts = () => {
    const pieChartData = [
      { key: "resourceDistribution", data: resourceDistribution },
      { key: "statusDistribution", data: statusDistribution },
    ];

    return (
      <div className={getGridClasses()}>
        {pieChartData.map(({ key, data }) => {
          const config = PIE_CHART_CONFIGS[key];
          return (
            <PieChart
              key={key}
              data={data}
              title={config.title}
              height={getPieChartHeight()}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderLineCharts()}
      {renderPieCharts()}
    </div>
  );
};

export default ChartsGrid;
