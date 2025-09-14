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
  LucideIcon,
} from "lucide-react";

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export const MAIN_MENU_ITEMS: MenuItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "servers", label: "Servers", icon: Server, badge: 12 },
  { id: "databases", label: "Databases", icon: Database, badge: 3 },
  { id: "storage", label: "Storage", icon: HardDrive },
  { id: "network", label: "Network", icon: Network },
  { id: "containers", label: "Containers", icon: Container, badge: 8 },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "alerts", label: "Alerts", icon: AlertTriangle, badge: 5 },
];

export const BOTTOM_MENU_ITEMS: MenuItem[] = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "help", label: "Help", icon: HelpCircle },
];

export const SYSTEM_STATUS_TEXT = "All Systems Operational";
