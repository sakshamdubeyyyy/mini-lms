export default function ProgressBar({ percentage = 0, showLabel = true }) {
  const value = Math.min(100, Math.max(0, Number(percentage) || 0));

  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-gray-600">Course Progress</span>

          <span className="font-semibold">{value}%</span>
        </div>
      )}

      <div
        role="progressbar"
        aria-label="Course progress"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 overflow-hidden rounded-full bg-gray-200"
      >
        <div
          className={`h-full rounded-full transition-all
            duration-500 ${value === 100 ? "bg-green-500" : "bg-indigo-600"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
