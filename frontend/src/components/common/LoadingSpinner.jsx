export default function LoadingSpinner() {
  return (
    <div role="status" className="flex items-center justify-center py-16">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

      <span className="sr-only">Loading...</span>
    </div>
  );
}
