import {
  ButtonVariant,
  ButtonSize,
  BadgeVariant,
  BadgeSize,
  StatCardColor,
} from "./ui";

export const BUTTON_BASE_CLASSES =
  "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  [ButtonVariant.PRIMARY]:
    "bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500",
  [ButtonVariant.SECONDARY]:
    "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500",
  [ButtonVariant.DANGER]:
    "bg-danger-600 text-white hover:bg-danger-700 focus:ring-danger-500",
  [ButtonVariant.GHOST]: "text-gray-600 hover:bg-gray-100 focus:ring-gray-500",
};

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  [ButtonSize.SMALL]: "px-3 py-1.5 text-sm",
  [ButtonSize.MEDIUM]: "px-4 py-2 text-sm",
  [ButtonSize.LARGE]: "px-6 py-3 text-base",
};

export const INPUT_BASE_CLASSES =
  "border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

export const INPUT_SIZE_CLASSES: Record<ButtonSize, string> = {
  [ButtonSize.SMALL]: "px-3 py-1.5 text-sm",
  [ButtonSize.MEDIUM]: "px-3 py-2 text-sm",
  [ButtonSize.LARGE]: "px-4 py-3 text-base",
};

export const INPUT_ERROR_CLASSES =
  "border-danger-300 focus:ring-danger-500 focus:border-danger-500";

export const BADGE_BASE_CLASSES =
  "inline-flex items-center font-medium rounded-full";

export const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  [BadgeVariant.PRIMARY]: "bg-primary-100 text-primary-800",
  [BadgeVariant.SUCCESS]: "bg-success-100 text-success-800",
  [BadgeVariant.WARNING]: "bg-warning-100 text-warning-800",
  [BadgeVariant.DANGER]: "bg-danger-100 text-danger-800",
  [BadgeVariant.GRAY]: "bg-gray-100 text-gray-800",
};

export const BADGE_SIZE_CLASSES: Record<BadgeSize, string> = {
  [BadgeSize.SMALL]: "px-2 py-0.5 text-xs",
  [BadgeSize.MEDIUM]: "px-2.5 py-1 text-sm",
  [BadgeSize.LARGE]: "px-3 py-1.5 text-base",
};

export const BADGE_DOT_CLASSES: Record<BadgeVariant, string> = {
  [BadgeVariant.PRIMARY]: "bg-primary-500",
  [BadgeVariant.SUCCESS]: "bg-success-500",
  [BadgeVariant.WARNING]: "bg-warning-500",
  [BadgeVariant.DANGER]: "bg-danger-500",
  [BadgeVariant.GRAY]: "bg-gray-500",
};

export const STAT_CARD_COLOR_CLASSES: Record<
  StatCardColor,
  {
    bg: string;
    icon: string;
    border: string;
  }
> = {
  [StatCardColor.BLUE]: {
    bg: "bg-primary-50",
    icon: "text-primary-600",
    border: "border-primary-200",
  },
  [StatCardColor.GREEN]: {
    bg: "bg-success-50",
    icon: "text-success-600",
    border: "border-success-200",
  },
  [StatCardColor.YELLOW]: {
    bg: "bg-warning-50",
    icon: "text-warning-600",
    border: "border-warning-200",
  },
  [StatCardColor.RED]: {
    bg: "bg-danger-50",
    icon: "text-danger-600",
    border: "border-danger-200",
  },
  [StatCardColor.PURPLE]: {
    bg: "bg-purple-50",
    icon: "text-purple-600",
    border: "border-purple-200",
  },
};
