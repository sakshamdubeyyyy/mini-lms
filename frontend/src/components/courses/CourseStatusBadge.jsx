const statusStyles = {
  DRAFT: "bg-amber-100 text-amber-700",

  PUBLISHED: "bg-emerald-100 text-emerald-700",

  ARCHIVED: "bg-slate-100 text-slate-600",
};

export default function CourseStatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        statusStyles[status] || statusStyles.DRAFT
      }`}
    >
      {status}
    </span>
  );
}
