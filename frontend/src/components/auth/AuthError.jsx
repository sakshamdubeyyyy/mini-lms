import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

export default function AuthError({ error, onDismiss }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          role="alert"
          className="mb-5 flex items-start gap-3
                     rounded-xl border border-destructive/20
                     bg-destructive-soft p-4
                     text-sm text-destructive"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />

          <p className="flex-1 leading-relaxed">{error}</p>

          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss error"
              className="rounded-md p-1 hover:bg-destructive/10"
            >
              <X size={16} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
