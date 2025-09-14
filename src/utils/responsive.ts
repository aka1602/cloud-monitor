import { BREAKPOINTS } from "../constants/breakpoints";
import { Breakpoint } from "../constants/ui";

export const isMobileScreen = (width: number): boolean => {
  return width < BREAKPOINTS[Breakpoint.MD];
};

export const isTabletScreen = (width: number): boolean => {
  return (
    width >= BREAKPOINTS[Breakpoint.MD] && width < BREAKPOINTS[Breakpoint.LG]
  );
};

export const isDesktopScreen = (width: number): boolean => {
  return width >= BREAKPOINTS[Breakpoint.LG];
};

export const isLargeDesktopScreen = (width: number): boolean => {
  return width >= BREAKPOINTS[Breakpoint.XL];
};

export const getCurrentBreakpoint = (width: number): Breakpoint => {
  if (width >= BREAKPOINTS[Breakpoint.XXL]) return Breakpoint.XXL;
  if (width >= BREAKPOINTS[Breakpoint.XL]) return Breakpoint.XL;
  if (width >= BREAKPOINTS[Breakpoint.LG]) return Breakpoint.LG;
  if (width >= BREAKPOINTS[Breakpoint.MD]) return Breakpoint.MD;
  return Breakpoint.SM;
};

export const getResponsiveGridColumns = (
  isMobile: boolean,
  isTablet: boolean
): string => {
  if (isMobile) return "grid-cols-1";
  if (isTablet) return "grid-cols-2";
  return "grid-cols-2 lg:grid-cols-4";
};
