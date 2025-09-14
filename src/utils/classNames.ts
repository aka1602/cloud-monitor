export const combineClassNames = (
  ...classes: (string | undefined | null | false)[]
): string => {
  return classes.filter(Boolean).join(" ");
};

export const conditionalClassName = (
  condition: boolean,
  trueClass: string,
  falseClass: string = ""
): string => {
  return condition ? trueClass : falseClass;
};

export const getFullWidthClass = (fullWidth: boolean): string => {
  return fullWidth ? "w-full" : "";
};

export const getIconPositionClass = (
  hasIcon: boolean,
  position: "left" | "right"
): string => {
  if (!hasIcon) return "";
  return position === "left" ? "pl-10" : "pr-10";
};
