import { Pencil, Trash2, Users } from "lucide-react";

import StudentTableSkeleton from "./StudentTableSkeleton";

function StudentTable({
  students,
  loading,
  deletingId,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return <StudentTableSkeleton />;
  }

  if (students.length === 0) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-slate-500">
          <Users size={28} />
        </div>

        <h3 className="mt-5 text-lg font-semibold text-white">
          No students match these filters
        </h3>

        <p className="mt-2 max-w-md text-sm text-slate-400">
          Try a broader search, clear one of the filters, or add a new student to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="custom-scrollbar overflow-x-auto">
      <table className="w-full min-w-[860px]">
        <thead>
          <tr className="border-b border-white/10 text-left">
            <th className="px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              ID
            </th>
            <th className="px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Student
            </th>
            <th className="px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Department
            </th>
            <th className="px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              CGPA
            </th>
            <th className="px-6 py-4 text-right text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            const initials = student.name
              .split(" ")
              .map((word) => word[0])
              .slice(0, 2)
              .join("")
              .toUpperCase();

            return (
              <tr
                key={student.id}
                className="border-b border-white/5 transition last:border-none hover:bg-white/[0.03]"
              >
                <td className="px-6 py-5 text-sm text-slate-500">
                  #{student.id}
                </td>

                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/15 to-blue-500/10 text-sm font-semibold text-cyan-200">
                      {initials}
                    </div>

                    <div>
                      <p className="text-sm font-medium text-white">
                        {student.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {student.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <span className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                    {student.department}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-white">
                      {student.cgpa.toFixed(2)}
                    </span>

                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                        style={{ width: `${student.cgpa * 10}%` }}
                      />
                    </div>
                  </div>
                </td>

                <td className="px-6 py-5">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(student)}
                      className="flex h-10 items-center gap-2 rounded-2xl border border-white/10 px-3 text-sm text-slate-300 transition hover:border-cyan-400/25 hover:bg-cyan-400/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300/50"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(student)}
                      disabled={deletingId === student.id}
                      className="flex h-10 items-center gap-2 rounded-2xl border border-red-500/15 px-3 text-sm text-red-200 transition hover:bg-red-500/10 focus:outline-none focus:ring-2 focus:ring-red-300/40 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                      {deletingId === student.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
