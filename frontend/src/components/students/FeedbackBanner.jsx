import { CheckCircle2, XCircle } from "lucide-react";

function FeedbackBanner({ feedback, onClose }) {
  if (!feedback) {
    return null;
  }

  const isSuccess = feedback.type === "success";
  const Icon = isSuccess ? CheckCircle2 : XCircle;

  return (
    <div
      className={`mb-6 flex items-start justify-between gap-4 rounded-2xl border px-4 py-3 text-sm shadow-[0_12px_48px_rgba(2,6,23,0.25)] ${
        isSuccess
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-100"
          : "border-red-500/20 bg-red-500/10 text-red-100"
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon size={18} className="mt-0.5 shrink-0" />
        <p>{feedback.message}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="text-current/80 transition hover:text-current"
      >
        Close
      </button>
    </div>
  );
}

export default FeedbackBanner;
