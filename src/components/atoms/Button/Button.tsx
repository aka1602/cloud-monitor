import React from "react";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonVariant, ButtonSize, IconPosition } from "../../../constants/ui";
import {
  BUTTON_BASE_CLASSES,
  BUTTON_VARIANT_CLASSES,
  BUTTON_SIZE_CLASSES,
} from "../../../constants/styles";
import {
  combineClassNames,
  getFullWidthClass,
} from "../../../utils/classNames";

export interface ButtonProps {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconPosition?: IconPosition;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = ButtonVariant.PRIMARY,
  size = ButtonSize.MEDIUM,
  icon: Icon,
  iconPosition = IconPosition.LEFT,
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = "button",
  className = "",
}) => {
  const isIconOnly = !children && Icon;

  const classes = combineClassNames(
    BUTTON_BASE_CLASSES,
    BUTTON_VARIANT_CLASSES[variant],
    BUTTON_SIZE_CLASSES[size],
    getFullWidthClass(fullWidth),
    className
  );

  const renderContent = () => {
    if (loading) {
      return (
        <div
          className={combineClassNames(
            "w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin",
            !isIconOnly ? "mr-2" : ""
          )}
        />
      );
    }

    if (isIconOnly && Icon) {
      return <Icon className="w-4 h-4" />;
    }

    return (
      <>
        {Icon && iconPosition === IconPosition.LEFT && (
          <Icon className="w-4 h-4 mr-2" />
        )}
        {children}
        {Icon && iconPosition === IconPosition.RIGHT && (
          <Icon className="w-4 h-4 ml-2" />
        )}
      </>
    );
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {renderContent()}
    </motion.button>
  );
};

export default Button;
