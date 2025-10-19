interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  jobCounts: {
    All: number;
    Applied: number;
    Interview: number;
    Offer: number;
    Rejected: number;
  };
}

export default function FilterBar({
  activeFilter,
  onFilterChange,
  jobCounts,
}: FilterBarProps) {
  const filters = ["All", "Applied", "Interview", "Offer", "Rejected"];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-8 ">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Filter by Status
      </h2>
      <div className="flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeFilter === filter
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-100 text-gray-800 hover:bg-gray-200"
            }`}
          >
            {filter} ({jobCounts[filter as keyof typeof jobCounts]})
          </button>
        ))}
      </div>
    </div>
  );
}
