import React, { useState } from "react";
import StatsGrid from "../features/dashboard/components/StatsGrid";
import ChartsGrid from "../features/dashboard/components/ChartsGrid";
import ResourceTable from "../components/Resources/ResourceTable";
import FilterBar from "../components/Filters/FilterBar";
import {
  mockResources,
  mockChartData,
  resourceDistribution,
  statusDistribution,
} from "../data/mockData";
import { CloudResource, SearchFilters } from "../types";
import { DashboardStats } from "../features/dashboard/components/StatsGrid";
import { calculateDashboardStats } from "../utils/dashboard";
import { generateFilterOptions, createDefaultFilters } from "../utils/filters";
import {
  DASHBOARD_PAGE_TITLE,
  DASHBOARD_PAGE_SUBTITLE,
} from "../constants/dashboard";

interface DashboardProps {
  searchTerm?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ searchTerm = "" }) => {
  const [filters, setFilters] = useState<SearchFilters>(
    createDefaultFilters(searchTerm)
  );

  React.useEffect(() => {
    setFilters((prev) => ({ ...prev, searchTerm }));
  }, [searchTerm]);

  const filterOptions = generateFilterOptions(mockResources);

  const dashboardStats: DashboardStats = calculateDashboardStats(mockResources);

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters(createDefaultFilters(searchTerm));
  };

  const handleResourceClick = (resource: CloudResource) => {
    console.log("Selected resource:", resource);
  };

  const renderPageHeader = () => (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {DASHBOARD_PAGE_TITLE}
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          {DASHBOARD_PAGE_SUBTITLE}
        </p>
      </div>
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
        <span className="hidden sm:inline">Last updated: </span>
        <span>{new Date().toLocaleTimeString()}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {renderPageHeader()}

      <StatsGrid stats={dashboardStats} />

      <ChartsGrid
        chartsData={mockChartData}
        resourceDistribution={resourceDistribution}
        statusDistribution={statusDistribution}
      />

      <FilterBar
        filters={filters}
        filterOptions={filterOptions}
        onFiltersChange={handleFiltersChange}
        onClearFilters={handleClearFilters}
      />

      <ResourceTable
        resources={mockResources}
        filters={filters}
        onResourceClick={handleResourceClick}
      />
    </div>
  );
};

export default Dashboard;
