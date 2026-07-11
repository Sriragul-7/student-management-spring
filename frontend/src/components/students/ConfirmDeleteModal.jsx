import { AlertTriangle, LoaderCircle } from "lucide-react";

function ConfirmDeleteModal({
  isOpen,
  student,
  deleting,
  error,
  onCancel,
  onConfirm,
}) {
  if (!isOpen || !student) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md">
      <div className="glass w-full max-w-md rounded-[28px] p-6 shadow-[0_24px_120px_rgba(2,6,23,0.65)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-red-500/20 bg-red-500/10 text-red-200">
          <AlertTriangle size={24} />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Delete student record?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          This will permanently remove <span className="font-medium text-white">{student.name}</span> from the directory.
        </p>

        {error && (
          <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="h-11 rounded-2xl border border-white/10 px-5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-red-500 px-5 text-sm font-medium text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deleting && <LoaderCircle className="animate-spin" size={16} />}
            {deleting ? "Deleting..." : "Delete Student"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
