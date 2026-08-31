import type { EquipmentFilter } from "@/types";

interface EquipmentFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  filter: EquipmentFilter;
  onFilterChange: (filter: EquipmentFilter) => void;
}

const FILTERS: { value: EquipmentFilter; label: string }[] = [
  { value: "all", label: "הכל" },
  { value: "available", label: "זמין" },
  { value: "borrowed", label: "מושאל" },
  { value: "mine", label: "הציוד שלי" },
];

export default function EquipmentFilters({ search, onSearchChange, filter, onFilterChange }: EquipmentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="חיפוש ציוד..."
        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm focus:border-gray-400 focus:outline-none sm:max-w-xs"
      />
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => onFilterChange(f.value)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
              filter === f.value
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
