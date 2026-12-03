import { motion, useReducedMotion } from "framer-motion";

export default function ProgressBar({ progress = 0 }) {
  const reduced = useReducedMotion();
  const percentage = Math.min(100, Math.max(0, Number(progress) || 0));

  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-muted-foreground">Progress</span>

        <span className="font-semibold text-foreground">{percentage}%</span>
      </div>

      <div
        role="progressbar"
        aria-label="Course progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="h-2.5 overflow-hidden rounded-full
                   bg-surface-secondary"
      >
        <motion.div
          initial={reduced ? false : { width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: reduced ? 0 : 0.6 }}
          className={`h-full rounded-full ${
            percentage === 100 ? "bg-success" : "bg-primary"
          }`}
        />
      </div>
    </div>
  );
}
