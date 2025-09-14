import React from "react";
import { Search } from "lucide-react";
import Input from "../../atoms/Input";
import { InputType, IconPosition } from "../../../constants/ui";

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}) => {
  return (
    <div className={`w-full max-w-lg ${className}`}>
      <Input
        type={InputType.SEARCH}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        icon={Search}
        iconPosition={IconPosition.LEFT}
        fullWidth
        className="bg-white"
      />
    </div>
  );
};

export default SearchBar;
