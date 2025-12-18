import { FC } from "react";
import "./FilterTabs.css";

interface FilterTabsProps {
  filters: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  showCount?: boolean;
  getCount?: (filter: string) => number;
}

const FilterTabs: FC<FilterTabsProps> = ({
  filters,
  activeFilter,
  onFilterChange,
  showCount = false,
  getCount,
}) => {
  return (
    <div className="filter-tabs">
      {filters.map((filter) => (
        <button
          key={filter}
          className={`filter-tab ${activeFilter === filter ? "active" : ""}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
          {showCount && getCount && (
            <span className="filter-count">({getCount(filter)})</span>
          )}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
