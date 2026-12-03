export default function DashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard"
      className="animate-pulse space-y-6 p-6"
    >
      <div className="h-8 w-64 rounded bg-surface-secondary" />

      <div
        className="grid grid-cols-1 gap-4
                   sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-36 rounded-2xl bg-surface-secondary" />
        ))}
      </div>

      <div className="h-72 rounded-2xl bg-surface-secondary" />

      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-64 rounded-2xl bg-surface-secondary" />
        ))}
      </div>
    </div>
  );
}
