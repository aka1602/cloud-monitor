import React from "react";
import { LucideIcon } from "lucide-react";
import { InputType, ButtonSize, IconPosition } from "../../../constants/ui";
import {
  INPUT_BASE_CLASSES,
  INPUT_SIZE_CLASSES,
  INPUT_ERROR_CLASSES,
} from "../../../constants/styles";
import {
  combineClassNames,
  getFullWidthClass,
  getIconPositionClass,
  conditionalClassName,
} from "../../../utils/classNames";

export interface InputProps {
  type?: InputType;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  disabled?: boolean;
  error?: string;
  icon?: LucideIcon;
  iconPosition?: IconPosition;
  fullWidth?: boolean;
  size?: ButtonSize;
  className?: string;
}

const Input: React.FC<InputProps> = ({
  type = InputType.TEXT,
  placeholder,
  value,
  onChange,
  onFocus,
  onBlur,
  disabled = false,
  error,
  icon: Icon,
  iconPosition = IconPosition.LEFT,
  fullWidth = false,
  size = ButtonSize.MEDIUM,
  className = "",
}) => {
  const classes = combineClassNames(
    INPUT_BASE_CLASSES,
    INPUT_SIZE_CLASSES[size],
    conditionalClassName(!!error, INPUT_ERROR_CLASSES),
    getFullWidthClass(fullWidth),
    getIconPositionClass(!!Icon, iconPosition),
    className
  );

  const renderIcon = () => {
    if (!Icon) return null;

    const iconClasses = combineClassNames(
      "absolute inset-y-0 flex items-center pointer-events-none",
      iconPosition === IconPosition.LEFT ? "left-0 pl-3" : "right-0 pr-3"
    );

    return (
      <div className={iconClasses}>
        <Icon className="h-5 w-5 text-gray-400" />
      </div>
    );
  };

  return (
    <div
      className={combineClassNames("relative", getFullWidthClass(fullWidth))}
    >
      {renderIcon()}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled}
        className={classes}
      />
      {error && <p className="mt-1 text-sm text-danger-600">{error}</p>}
    </div>
  );
};

export default Input;
