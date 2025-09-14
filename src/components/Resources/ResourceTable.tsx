import React, { useState } from 'react';
import { CloudResource, SearchFilters } from '../../types';
import { 
  Server, 
  Database, 
  HardDrive, 
  Network, 
  Container,
  MoreVertical,
  Play,
  Square,
  RefreshCw,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ResourceTableProps {
  resources: CloudResource[];
  filters: SearchFilters;
  onResourceClick: (resource: CloudResource) => void;
}

const ResourceTable: React.FC<ResourceTableProps> = ({
  resources,
  filters,
  onResourceClick,
}) => {
  const [sortField, setSortField] = useState<keyof CloudResource>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [selectedResource, setSelectedResource] = useState<string | null>(null);

  const getResourceIcon = (type: CloudResource['type']) => {
    const iconMap = {
      server: Server,
      database: Database,
      storage: HardDrive,
      network: Network,
      container: Container,
    };
    return iconMap[type];
  };

  const getStatusColor = (status: CloudResource['status']) => {
    const colorMap = {
      running: 'bg-success-100 text-success-800',
      stopped: 'bg-gray-100 text-gray-800',
      error: 'bg-danger-100 text-danger-800',
      warning: 'bg-warning-100 text-warning-800',
      maintenance: 'bg-primary-100 text-primary-800',
    };
    return colorMap[status];
  };

  const getStatusDot = (status: CloudResource['status']) => {
    const colorMap = {
      running: 'bg-success-500',
      stopped: 'bg-gray-500',
      error: 'bg-danger-500',
      warning: 'bg-warning-500',
      maintenance: 'bg-primary-500',
    };
    return colorMap[status];
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = !filters.searchTerm || 
      resource.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      resource.region.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      resource.account.toLowerCase().includes(filters.searchTerm.toLowerCase());
    
    const matchesStatus = !filters.status || filters.status === 'all' || resource.status === filters.status;
    const matchesType = !filters.type || filters.type === 'all' || resource.type === filters.type;
    const matchesRegion = !filters.region || filters.region === 'all' || resource.region === filters.region;
    const matchesAccount = !filters.account || filters.account === 'all' || resource.account === filters.account;

    return matchesSearch && matchesStatus && matchesType && matchesRegion && matchesAccount;
  });

  const sortedResources = [...filteredResources].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return 0;
  });

  const handleSort = (field: keyof CloudResource) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const formatUptime = (hours: number) => {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Resources ({sortedResources.length})
        </h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('name')}
              >
                Resource
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('status')}
              >
                Status
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('region')}
              >
                Region
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('cpuUsage')}
              >
                CPU
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('memoryUsage')}
              >
                Memory
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('uptime')}
              >
                Uptime
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('cost')}
              >
                Cost/Month
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <AnimatePresence>
              {sortedResources.map((resource) => {
                const Icon = getResourceIcon(resource.type);
                return (
                  <motion.tr
                    key={resource.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => onResourceClick(resource)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Icon className="h-4 w-4 text-gray-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{resource.name}</div>
                          <div className="text-sm text-gray-500 capitalize">{resource.type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${getStatusDot(resource.status)}`}></div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(resource.status)}`}>
                          {resource.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {resource.region}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className={`h-2 rounded-full ${
                              resource.cpuUsage > 80 ? 'bg-danger-500' : 
                              resource.cpuUsage > 60 ? 'bg-warning-500' : 'bg-success-500'
                            }`}
                            style={{ width: `${resource.cpuUsage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-900">{resource.cpuUsage}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className={`h-2 rounded-full ${
                              resource.memoryUsage > 80 ? 'bg-danger-500' : 
                              resource.memoryUsage > 60 ? 'bg-warning-500' : 'bg-success-500'
                            }`}
                            style={{ width: `${resource.memoryUsage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-900">{resource.memoryUsage}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatUptime(resource.uptime)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${resource.cost}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedResource(selectedResource === resource.id ? null : resource.id);
                          }}
                          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        
                        {selectedResource === resource.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <div className="py-1">
                              <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                <Play className="h-4 w-4 mr-2" />
                                Start
                              </button>
                              <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                <Square className="h-4 w-4 mr-2" />
                                Stop
                              </button>
                              <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Restart
                              </button>
                              <hr className="my-1" />
                              <button className="flex items-center px-4 py-2 text-sm text-danger-600 hover:bg-danger-50 w-full text-left">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResourceTable;
