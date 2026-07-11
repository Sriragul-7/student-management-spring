import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({
  currentPage,
  totalPages,
  totalElements,
  pageSize,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return null;
  }

  const start = currentPage * pageSize + 1;
  const end = Math.min((currentPage + 1) * pageSize, totalElements);

  return (
    <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-400">
        Showing <span className="text-white">{start}</span>-<span className="text-white">{end}</span> of <span className="text-white">{totalElements}</span> students
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={currentPage === 0}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex h-10 items-center justify-center gap-2 rounded-2xl border border-white/10 px-3 text-sm text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={16} />
          Prev
        </button>

        <span className="text-sm text-slate-400">
          Page <span className="font-medium text-white">{currentPage + 1}</span> of <span className="font-medium text-white">{totalPages}</span>
        </span>

        <button
          type="button"
          disabled={currentPage >= totalPages - 1}
          onClick={() => onPageChange(currentPage + 1)}
          className="flex h-10 items-center justify-center gap-2 rounded-2xl border border-white/10 px-3 text-sm text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
