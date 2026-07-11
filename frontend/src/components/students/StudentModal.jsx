import { useEffect, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  cgpa: "",
};

function StudentModal({
  isOpen,
  mode,
  student,
  onClose,
  onSubmit,
  departments,
}) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setErrors({});
    setSubmitting(false);

    if (student) {
      setFormData({
        name: student.name ?? "",
        email: student.email ?? "",
        department: student.department ?? "",
        cgpa: student.cgpa?.toString() ?? "",
      });
      return;
    }

    setFormData(emptyForm);
  }, [isOpen, student]);

  if (!isOpen) {
    return null;
  }

  const isEdit = mode === "edit";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      message: "",
      general: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setErrors({});

      await onSubmit({
        ...formData,
        cgpa: formData.cgpa === "" ? null : Number(formData.cgpa),
      });
    } catch (error) {
      const responseErrors = error.response?.data;

      if (responseErrors && typeof responseErrors === "object") {
        setErrors(responseErrors);
      } else {
        setErrors({
          general: `Unable to ${isEdit ? "update" : "create"} student.`,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md">
      <div className="glass w-full max-w-xl rounded-[28px] shadow-[0_24px_120px_rgba(2,6,23,0.65)]">
        <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {isEdit ? "Edit Student" : "Add Student"}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {isEdit
                ? "Update the selected student record."
                : "Create a new student record in the directory."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-500 transition hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >
          {(errors.general || errors.message) && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {errors.general || errors.message}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-slate-400">
                Student Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter student name"
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40"
              />

              {errors.name && (
                <p className="mt-2 text-xs text-red-300">{errors.name}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-slate-400">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40"
              />

              {errors.email && (
                <p className="mt-2 text-xs text-red-300">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Department
              </label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="h-12 w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 text-sm text-slate-200 outline-none transition focus:border-cyan-400/40"
              >
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option
                    key={department}
                    value={department}
                  >
                    {department}
                  </option>
                ))}
              </select>

              {errors.department && (
                <p className="mt-2 text-xs text-red-300">
                  {errors.department}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-400">
                CGPA
              </label>

              <input
                type="number"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.01"
                placeholder="8.50"
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40"
              />

              {errors.cgpa && (
                <p className="mt-2 text-xs text-red-300">{errors.cgpa}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="h-11 rounded-2xl border border-white/10 px-5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-5 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <LoaderCircle className="animate-spin" size={16} />}
              {submitting
                ? isEdit
                  ? "Saving..."
                  : "Creating..."
                : isEdit
                  ? "Save Changes"
                  : "Create Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;
