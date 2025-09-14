import { useState, useEffect } from "react";
import { Breakpoint } from "../constants/ui";
import { BREAKPOINTS, DEFAULT_WINDOW_SIZE } from "../constants/breakpoints";
import {
  isMobileScreen,
  isTabletScreen,
  isDesktopScreen,
  isLargeDesktopScreen,
  getCurrentBreakpoint,
} from "../utils/responsive";

interface WindowSize {
  width: number;
  height: number;
}

interface ResponsiveData {
  windowSize: WindowSize;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLargeDesktop: boolean;
  breakpoint: Breakpoint;
  breakpoints: typeof BREAKPOINTS;
}

export const useResponsive = (): ResponsiveData => {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width:
      typeof window !== "undefined"
        ? window.innerWidth
        : DEFAULT_WINDOW_SIZE.width,
    height:
      typeof window !== "undefined"
        ? window.innerHeight
        : DEFAULT_WINDOW_SIZE.height,
  });

  useEffect(() => {
    const handleResize = (): void => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    windowSize,
    isMobile: isMobileScreen(windowSize.width),
    isTablet: isTabletScreen(windowSize.width),
    isDesktop: isDesktopScreen(windowSize.width),
    isLargeDesktop: isLargeDesktopScreen(windowSize.width),
    breakpoint: getCurrentBreakpoint(windowSize.width),
    breakpoints: BREAKPOINTS,
  };
};
