import { BookOpen, CheckCircle, FileText, Archive } from "lucide-react";

export default function CourseStats({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      label: "Total courses",
      value: stats.total,
      icon: BookOpen,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "Published",
      value: stats.published,
      icon: CheckCircle,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Drafts",
      value: stats.draft,
      icon: FileText,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Archived",
      value: stats.archived,
      icon: Archive,
      color: "text-slate-600 bg-slate-100",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="rounded-xl border bg-white p-5">
          <div className={`w-fit rounded-lg p-3 ${color}`}>
            <Icon size={22} />
          </div>

          <p className="mt-4 text-3xl font-bold">{value}</p>

          <p className="mt-1 text-sm text-slate-500">{label}</p>
        </div>
      ))}
    </div>
  );
}
