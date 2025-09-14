import React from "react";
import { BadgeVariant, BadgeSize } from "../../../constants/ui";
import {
  BADGE_BASE_CLASSES,
  BADGE_VARIANT_CLASSES,
  BADGE_SIZE_CLASSES,
  BADGE_DOT_CLASSES,
} from "../../../constants/styles";
import { combineClassNames } from "../../../utils/classNames";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = BadgeVariant.GRAY,
  size = BadgeSize.MEDIUM,
  dot = false,
  className = "",
}) => {
  const classes = combineClassNames(
    BADGE_BASE_CLASSES,
    BADGE_VARIANT_CLASSES[variant],
    BADGE_SIZE_CLASSES[size],
    className
  );

  const renderDot = () => {
    if (!dot) return null;

    return (
      <div
        className={combineClassNames(
          "w-2 h-2 rounded-full mr-1.5",
          BADGE_DOT_CLASSES[variant]
        )}
      />
    );
  };

  return (
    <span className={classes}>
      {renderDot()}
      {children}
    </span>
  );
};

export default Badge;
