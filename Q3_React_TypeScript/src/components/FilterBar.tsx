import type { Filter } from "../types";

interface FilterBarProps {
  current: Filter;
  onChange: (filter: Filter) => void;
}

const filters: readonly Filter[] = ["All", "Pending", "Completed"];

export default function FilterBar({ current, onChange }: FilterBarProps) {
  return (
    <div className="filters">
      {filters.map((filter) => (
        <button key={filter} type="button" className={filter === current ? "active" : ""} onClick={() => onChange(filter)}>
          {filter}
        </button>
      ))}
    </div>
  );
}
