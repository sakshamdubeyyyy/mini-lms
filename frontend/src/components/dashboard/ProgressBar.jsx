import { motion } from "framer-motion";

export default function ProgressBar({ progress = 0 }) {
  const percentage = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-500">Progress</span>

        <span className="font-semibold text-slate-700">{percentage}%</span>
      </div>

      <div
        role="progressbar"
        aria-label="Course progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="h-2.5 overflow-hidden rounded-full
                   bg-slate-100"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6 }}
          className={`h-full rounded-full ${
            percentage === 100 ? "bg-green-500" : "bg-indigo-600"
          }`}
        />
      </div>
    </div>
  );
}
