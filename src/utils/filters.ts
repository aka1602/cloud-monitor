import { CloudResource, SearchFilters, FilterOptions } from "../types";
import { ResourceStatus, ResourceType } from "../constants/ui";

export const generateFilterOptions = (
  resources: CloudResource[]
): FilterOptions => {
  return {
    status: Array.from(new Set(resources.map((r) => r.status))),
    type: Array.from(new Set(resources.map((r) => r.type))),
    region: Array.from(new Set(resources.map((r) => r.region))),
    account: Array.from(new Set(resources.map((r) => r.account))),
  };
};

export const createDefaultFilters = (
  searchTerm: string = ""
): SearchFilters => {
  return {
    searchTerm,
    status: "all",
    type: "all",
    region: "all",
    account: "all",
  };
};

export const filterResources = (
  resources: CloudResource[],
  filters: SearchFilters
): CloudResource[] => {
  return resources.filter((resource) => {
    const matchesSearch =
      !filters.searchTerm ||
      resource.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      resource.region
        .toLowerCase()
        .includes(filters.searchTerm.toLowerCase()) ||
      resource.account.toLowerCase().includes(filters.searchTerm.toLowerCase());

    const matchesStatus =
      filters.status === "all" || resource.status === filters.status;
    const matchesType =
      filters.type === "all" || resource.type === filters.type;
    const matchesRegion =
      filters.region === "all" || resource.region === filters.region;
    const matchesAccount =
      filters.account === "all" || resource.account === filters.account;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesType &&
      matchesRegion &&
      matchesAccount
    );
  });
};

export const sortResources = <T extends CloudResource>(
  resources: T[],
  sortField: keyof T,
  sortDirection: "asc" | "desc"
): T[] => {
  return [...resources].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });
};
