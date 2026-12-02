import { BookOpen } from "lucide-react";

export default function EmptyState({
  title = "No courses found",
  description = "Try changing your search or filters.",
}) {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <BookOpen size={48} className="mb-4 text-slate-300" />

      <h3 className="text-lg font-semibold">{title}</h3>

      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
  );
}
