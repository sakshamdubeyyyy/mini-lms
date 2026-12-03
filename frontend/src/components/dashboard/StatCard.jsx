import { motion } from "framer-motion";

const colorStyles = {
  indigo: "bg-indigo-100 text-indigo-600",
  green: "bg-green-100 text-green-600",
  amber: "bg-amber-100 text-amber-600",
  purple: "bg-purple-100 text-purple-600",
  blue: "bg-blue-100 text-blue-600",
  rose: "bg-rose-100 text-rose-600",
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "indigo",
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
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

      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>

      <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>

      {description && (
        <p className="mt-2 text-xs text-slate-500">{description}</p>
      )}
    </motion.div>
  );
}
