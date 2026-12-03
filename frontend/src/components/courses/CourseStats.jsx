import { BookOpen, CheckCircle, FileText, Archive } from "lucide-react";

export default function CourseStats({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      label: "Total courses",
      value: stats.total,
      icon: BookOpen,
      color: "text-primary bg-primary-soft",
    },
    {
      label: "Published",
      value: stats.published,
      icon: CheckCircle,
      color: "text-success bg-success-soft",
    },
    {
      label: "Drafts",
      value: stats.draft,
      icon: FileText,
      color: "text-warning bg-warning-soft",
    },
    {
      label: "Archived",
      value: stats.archived,
      icon: Archive,
      color: "text-muted-foreground bg-surface-secondary",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-xl border border-border bg-surface p-5"
        >
          <div className={`w-fit rounded-lg p-3 ${color}`}>
            <Icon size={22} />
          </div>

          <p className="mt-4 text-3xl font-bold">{value}</p>

          <p className="mt-1 text-sm text-muted-foreground">{label}</p>
        </div>
      ))}
    </div>
  );
}
