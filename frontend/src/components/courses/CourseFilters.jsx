import { Search, X } from "lucide-react";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500";

export default function CourseFilters({
  filters,
  onChange,
  categories = [],
  isAdmin = false,
}) {
  const update = (field, value) => {
    onChange({
      ...filters,
      [field]: value,
      page: 1,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-56 flex-1">
        <Search size={18} className="absolute left-3 top-3 text-slate-400" />

        <input
          aria-label="Search courses"
          value={filters.search}
          placeholder="Search courses..."
          onChange={(event) => update("search", event.target.value)}
          className={`${inputClass} pl-10`}
        />
      </div>

      <div>
        <select
          aria-label="Category"
          value={filters.category}
          onChange={(event) => update("category", event.target.value)}
          className={inputClass}
        >
          <option value="">All categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <select
          aria-label="Difficulty level"
          value={filters.level}
          onChange={(event) => update("level", event.target.value)}
          className={inputClass}
        >
          <option value="">All levels</option>
          <option value="BEGINNER">Beginner</option>
          <option value="INTERMEDIATE">Intermediate</option>
          <option value="ADVANCED">Advanced</option>
          <option value="ALL_LEVELS">All skill levels</option>
        </select>
      </div>

      {isAdmin && (
        <div>
          <select
            aria-label="Course status"
            value={filters.status}
            onChange={(event) => update("status", event.target.value)}
            className={inputClass}
          >
            <option value="">All statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      )}

      <div>
        <select
          aria-label="Sort courses"
          value={`${filters.sortBy}:${filters.sortOrder}`}
          onChange={(event) => {
            const [sortBy, sortOrder] = event.target.value.split(":");

            onChange({
              ...filters,
              sortBy,
              sortOrder,
              page: 1,
            });
          }}
          className={inputClass}
        >
          <option value="createdAt:desc">Newest first</option>
          <option value="createdAt:asc">Oldest first</option>
          <option value="title:asc">Title A–Z</option>
          <option value="title:desc">Title Z–A</option>
          <option value="duration:asc">Shortest duration</option>
        </select>
      </div>

      <button
        type="button"
        onClick={() =>
          onChange({
            search: "",
            category: "",
            level: "",
            status: "",
            sortBy: "createdAt",
            sortOrder: "desc",
            page: 1,
          })
        }
        className="flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm"
      >
        <X size={16} />
        Reset
      </button>
    </div>
  );
}
