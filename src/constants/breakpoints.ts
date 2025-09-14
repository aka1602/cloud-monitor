import { Breakpoint } from "./ui";

export interface BreakpointConfig {
  [Breakpoint.SM]: number;
  [Breakpoint.MD]: number;
  [Breakpoint.LG]: number;
  [Breakpoint.XL]: number;
  [Breakpoint.XXL]: number;
}

export const BREAKPOINTS: BreakpointConfig = {
  [Breakpoint.SM]: 640,
  [Breakpoint.MD]: 768,
  [Breakpoint.LG]: 1024,
  [Breakpoint.XL]: 1280,
  [Breakpoint.XXL]: 1536,
};

export const DEFAULT_WINDOW_SIZE = {
  width: 1024,
  height: 768,
};
