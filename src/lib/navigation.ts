import {
  FiGrid,
  FiCamera,
  FiTrendingUp,
  FiTrendingDown,
  FiCloud,
  FiDroplet,
  FiActivity,
  FiAlertTriangle,
  FiMap,
  FiScissors,
  FiBell,
  FiFileText,
  FiEye,
  FiCalendar,
} from "react-icons/fi";
import type { IconType } from "react-icons";

export interface NavItem {
  key: string;
  label: string;
  href: string;
  icon: IconType;
  group: "monitor" | "predict" | "advise" | "manage";
}

export const navItems: NavItem[] = [
  { key: "overview", label: "Overview", href: "/", icon: FiGrid, group: "monitor" },
  { key: "disease", label: "Disease Detection", href: "/disease-detection", icon: FiCamera, group: "monitor" },
  { key: "weather", label: "Weather Analysis", href: "/weather", icon: FiCloud, group: "monitor" },
  { key: "map", label: "Plantation Map", href: "/map", icon: FiMap, group: "monitor" },

  { key: "yield", label: "Yield Prediction", href: "/yield-prediction", icon: FiTrendingUp, group: "predict" },
  { key: "yield-loss", label: "Yield Loss", href: "/yield-loss", icon: FiTrendingDown, group: "predict" },
  { key: "harvest", label: "Harvest Timing", href: "/harvest", icon: FiScissors, group: "predict" },
  { key: "risk", label: "Risk Assessment", href: "/risk-assessment", icon: FiAlertTriangle, group: "predict" },

  { key: "fertilizer", label: "Fertilizer Plan", href: "/fertilizer", icon: FiDroplet, group: "advise" },
  { key: "treatment", label: "Treatment Guide", href: "/treatment", icon: FiActivity, group: "advise" },
  { key: "nutrient", label: "Nutrient Analysis", href: "/nutrient-analysis", icon: FiEye, group: "advise" },

  { key: "calendar", label: "Schedule Calendar", href: "/calendar", icon: FiCalendar, group: "manage" },
  { key: "notifications", label: "Notifications", href: "/notifications", icon: FiBell, group: "manage" },
  { key: "reports", label: "Reports", href: "/reports", icon: FiFileText, group: "manage" },
];

export const groupLabels: Record<NavItem["group"], string> = {
  monitor: "Monitor",
  predict: "Predict",
  advise: "Advise",
  manage: "Manage",
};
