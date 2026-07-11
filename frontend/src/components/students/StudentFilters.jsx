import {
  ArrowDownAZ,
  Filter,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

function StudentFilters({
  filters,
  onFilterChange,
  onClear,
  onAddStudent,
  departments,
}) {
  const hasFilters =
    filters.name ||
    filters.department ||
    filters.minCgpa ||
    filters.maxCgpa ||
    filters.sort !== "name,asc";

  return (
    <div className="border-b border-white/10 px-5 py-5 sm:px-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Student Directory
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Search, filter, sort, and manage live student records.
            </p>
          </div>

          <button
            type="button"
            onClick={onAddStudent}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-5 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300/60"
          >
            <Plus size={18} />
            Add Student
          </button>
        </div>

        <div className="grid gap-3 xl:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))_auto]">
          <label className="relative block">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              name="name"
              value={filters.name}
              onChange={onFilterChange}
              placeholder="Search by student name"
              className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40 focus:bg-white/[0.07]"
            />
          </label>

          <label className="relative block">
            <Filter
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <select
              name="department"
              value={filters.department}
              onChange={onFilterChange}
              className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/80 pl-11 pr-4 text-sm text-slate-200 outline-none transition focus:border-cyan-400/40"
            >
              <option value="">All departments</option>
              {departments.map((department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              ))}
            </select>
          </label>

          <label className="relative block">
            <SlidersHorizontal
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="number"
              name="minCgpa"
              min="0"
              max="10"
              step="0.01"
              value={filters.minCgpa}
              onChange={onFilterChange}
              placeholder="Min CGPA"
              className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40"
            />
          </label>

          <input
            type="number"
            name="maxCgpa"
            min="0"
            max="10"
            step="0.01"
            value={filters.maxCgpa}
            onChange={onFilterChange}
            placeholder="Max CGPA"
            className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40"
          />

          <label className="relative block">
            <ArrowDownAZ
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <select
              name="sort"
              value={filters.sort}
              onChange={onFilterChange}
              className="h-11 w-full rounded-2xl border border-white/10 bg-slate-950/80 pl-11 pr-4 text-sm text-slate-200 outline-none transition focus:border-cyan-400/40"
            >
              <option value="name,asc">Name: A to Z</option>
              <option value="name,desc">Name: Z to A</option>
              <option value="cgpa,desc">CGPA: High to low</option>
              <option value="cgpa,asc">CGPA: Low to high</option>
            </select>
          </label>

          <button
            type="button"
            onClick={onClear}
            disabled={!hasFilters}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 px-4 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X size={16} />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentFilters;
