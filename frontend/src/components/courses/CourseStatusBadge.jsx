const statusStyles = {
  DRAFT: "bg-warning-soft text-warning",

  PUBLISHED: "bg-success-soft text-success",

  ARCHIVED: "bg-surface-secondary text-muted-foreground",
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
