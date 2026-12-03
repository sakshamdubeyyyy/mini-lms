import { Link } from "react-router-dom";
import { Inbox } from "lucide-react";

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionLink,
}) {
  return (
    <div
      className="flex flex-col items-center
                 rounded-2xl border border-dashed
                 border-slate-300 bg-white
                 px-6 py-12 text-center"
    >
      <Inbox size={48} className="mb-4 text-slate-400" aria-hidden="true" />

      <h3 className="text-lg font-semibold">{title}</h3>

      <p className="mt-2 text-sm text-slate-500">{description}</p>

      {actionLabel && actionLink && (
        <Link
          to={actionLink}
          className="mt-5 rounded-xl bg-indigo-600
                     px-5 py-3 text-white
                     hover:bg-indigo-700"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
