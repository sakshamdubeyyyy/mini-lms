import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
export default function EmptyState({
  title = "No courses found",
  description = "Try changing your search or filters.",
  icon: Icon = BookOpen,
  actionLabel,
  actionLink,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-2xl border border-dashed border-border bg-surface px-5 py-12 text-center",
        className,
      )}
    >
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Icon size={27} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      {actionLabel && actionLink && (
        <Link
          to={actionLink}
          className="mt-5 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
