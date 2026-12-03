import { motion, useReducedMotion } from "framer-motion";

const colorStyles = {
  indigo: "bg-primary-soft text-primary",
  green: "bg-success-soft text-success",
  amber: "bg-warning-soft text-warning",
  purple: "bg-accent-soft text-accent",
  blue: "bg-info-soft text-info",
  rose: "bg-destructive-soft text-destructive",
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "indigo",
  description,
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileHover={reduced ? undefined : { y: -3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-border
                 bg-surface p-5 shadow-card transition-shadow hover:shadow-elevated"
    >
      <div className="flex items-center justify-between">
        <div
          className={`rounded-xl p-3 ${
            colorStyles[color] || colorStyles.indigo
          }`}
        >
          <Icon size={24} aria-hidden="true" />
        </div>
      </div>

      <p className="mt-4 text-sm font-medium text-muted-foreground">{title}</p>

      <h3 className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-foreground">
        {value}
      </h3>

      {description && (
        <p className="mt-2 text-xs text-muted-foreground">{description}</p>
      )}
    </motion.div>
  );
}
